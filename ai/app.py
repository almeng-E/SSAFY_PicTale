from fastapi import FastAPI, HTTPException, Query
from fastapi.staticfiles import StaticFiles
from typing import List, Dict, Any
from datetime import datetime
import os, json, base64, uuid, pathlib
import httpx
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker

from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict

# -------------------------------------------------
# Settings (Pydantic v2)
# -------------------------------------------------
BASE_DIR = Path(__file__).resolve().parents[1]  # 프로젝트 루트

class Settings(BaseSettings):
    DB_URL: str
    GMS_KEY: str
    GMS_GEMINI_MODEL: str = "gemini-2.0-flash-exp-image-generation"

    IMAGE_SAVE_DIR: str = str(BASE_DIR / "data" / "illustrations")
    IMAGE_BASE_URL: str = "http://localhost:8000/illustrations"  # 필요시 사용
    SPRING_CALLBACK_URL: str | None = None
    # Settings(BaseSettings) 안에 추가
    BACKGROUND_DIR: str = r"C:\data\backgrounds"

    model_config = SettingsConfigDict(
        env_file=str(BASE_DIR / ".env"),
        env_file_encoding="utf-8"
    )

settings = Settings()

# -------------------------------------------------
# DB
# -------------------------------------------------
engine = create_engine(settings.DB_URL, pool_pre_ping=True, pool_recycle=600)
SessionLocal = sessionmaker(bind=engine)

# -------------------------------------------------
# FastAPI
# -------------------------------------------------
app = FastAPI(title="Pictale Picturebook Generator")

# 정적 파일 서빙 (/illustrations → IMAGE_SAVE_DIR)
app.mount(
    "/illustrations",
    StaticFiles(directory=Path(settings.IMAGE_SAVE_DIR)),
    name="illustrations",
)

# -------------------------------------------------
# Utils
# -------------------------------------------------
def ensure_dir(path: str):
    pathlib.Path(path).mkdir(parents=True, exist_ok=True)

def save_image_bytes(b: bytes, out_path: str):
    ensure_dir(os.path.dirname(out_path))
    with open(out_path, "wb") as f:
        f.write(b)

def now_ko() -> str:
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")

# ---- Art style presets & prompt helpers ----
STYLE_PRESETS: dict[str, str] = {
    "technical_pencil": "A technical pencil drawing",
    "charcoal": "A charcoal drawing",
    "color_pencil": "A color pencil drawing",
    "pastel_painting": "A pastel painting",
    "digital_art": "A digital art illustration",
    "art_deco_poster": "An art deco poster",
    "watercolor_gouache": "A watercolor and gouache painting",
}

def normalize_style(key: str | None) -> str:
    if not key:
        return "pastel_painting"
    k = key.strip().lower().replace("-", "_").replace(" ", "_")
    return k if k in STYLE_PRESETS else "pastel_painting"

DEFAULT_CHAR_BRIEF_EN = (
    "a child protagonist with a round face, big expressive eyes, "
    "a pastel outfit, and simplified shapes"
)

def to_illustration_prompt(
    scene_text_en: str,
    character_brief_en: str | None = None,
    style_key: str | None = None
) -> str:
    """
    장면(영문)을 입력으로 받아, 그림책 삽화 스타일의 이미지 프롬프트(영문)를 생성.
    """
    skey = normalize_style(style_key)
    style_phrase = STYLE_PRESETS[skey]
    return f"""
        {style_phrase} of the scene.
        Children's picture-book illustration, non-photorealistic, hand-painted look,
        soft flat shading, thick outlines, rounded simple shapes,
        pastel limited color palette, warm lighting,
        no photographic textures, no realistic rendering.
        
        Consistent main character: {character_brief_en or DEFAULT_CHAR_BRIEF_EN}.
        
        Scene:
        {scene_text_en}
        
        Style: child-friendly, cozy, whimsical, high-quality illustration for print.
        Composition: clear subject focus, minimal background clutter.
    """.strip()

# -------------------------------------------------
# Gemini helpers (Text/Image)
# -------------------------------------------------
GEMINI_BASE = "https://gms.ssafy.io/gmsapi/generativelanguage.googleapis.com"

async def _gemini_generate(
    parts: list[dict],
    modalities: list[str],
    max_tokens: int | None = None,
    temperature: float | None = None,
    response_mime: str | None = None,   # 👈 추가
) -> dict:
    url = f"{GEMINI_BASE}/v1beta/models/{settings.GMS_GEMINI_MODEL}:generateContent?key={settings.GMS_KEY}"

    # ✅ 모달리티는 대문자 값 사용
    _modalities = [m.upper() for m in modalities]

    body = {
        "contents": [{"parts": parts}],
        "generationConfig": {
            "responseModalities": _modalities
        }
    }
    # ✅ JSON 강제 (필요한 호출에만 켜서 사용)
    if response_mime:
        body["generationConfig"]["responseMimeType"] = response_mime

    if max_tokens is not None:
        body["generationConfig"]["maxOutputTokens"] = max_tokens
    if temperature is not None:
        body["generationConfig"]["temperature"] = temperature

    async with httpx.AsyncClient(timeout=180) as client:
        resp = await client.post(url, json=body)
        if resp.status_code >= 400:
            raise HTTPException(status_code=500, detail=f"Gemini gen failed: {resp.status_code} {resp.text}")
        return resp.json()


def _gemini_extract_text(data: dict) -> str:
    """
    candidates[].content.parts[] 중 text 필드 합치기
    """
    text_chunks: List[str] = []
    for cand in data.get("candidates", []) or []:
        for part in cand.get("content", {}).get("parts", []) or []:
            t = part.get("text")
            if t:
                text_chunks.append(t.strip())
    return "\n".join([t for t in text_chunks if t]).strip()

def _gemini_extract_images(data: dict) -> List[tuple[str, str]]:
    """
    returns [(mime_type, base64), ...]
    parts[].inline_data{mime_type,data} 또는 parts[].inlineData 호환
    """
    images: List[tuple[str, str]] = []
    for cand in data.get("candidates", []) or []:
        for part in cand.get("content", {}).get("parts", []) or []:
            inline = part.get("inline_data") or part.get("inlineData")
            if inline and inline.get("data"):
                images.append((
                    inline.get("mime_type") or inline.get("mimeType") or "image/png",
                    inline["data"]
                ))
    return images

# -------------------------------------------------
# Step 1: 시나리오/장면/문장 추출 (DB)
# -------------------------------------------------
def fetch_scenario_bundle(session, scenario_id: int) -> Dict[str, Any]:
    """
    scenes.scene_seq 순으로, 각 장면의 문장을 단어 순서대로 합침.
    place/timezone도 함께.
    """
    # 시나리오 메타
    meta = session.execute(text("""
        SELECT s.scenario_id, s.scenario_name, s.subject_id, s.user_id
          FROM scenarios s
         WHERE s.scenario_id = :sid
    """), {"sid": scenario_id}).mappings().first()
    if not meta:
        raise HTTPException(status_code=404, detail="Scenario not found")

    # 긴 문장 대비 GROUP_CONCAT 길이 확장
    session.execute(text("SET SESSION group_concat_max_len = 1000000"))

    # elements → word_images → words 경로로 JOIN
    rows = session.execute(text("""
        SELECT
            sc.scene_id,
            sc.scene_seq,
            p.place_name,
            tz.timezone_name,
            GROUP_CONCAT(
                w.word
                ORDER BY se.sentence_seq, e.word_seq
                SEPARATOR ' '
            ) AS scene_text
        FROM scenes sc
        JOIN places p         ON p.place_id = sc.place_id
        JOIN timezones tz     ON tz.timezone_id = sc.timezone_id
        LEFT JOIN sentences se   ON se.scene_id = sc.scene_id
        LEFT JOIN elements e     ON e.sentence_id = se.sentence_id
        LEFT JOIN word_images wi ON wi.word_img_id = e.word_img_id
        LEFT JOIN words w        ON w.word_id = wi.word_id
        WHERE sc.scenario_id = :sid
        GROUP BY sc.scene_id, sc.scene_seq, p.place_name, tz.timezone_name
        ORDER BY sc.scene_seq ASC
    """), {"sid": scenario_id}).mappings().all()

    scenes: List[Dict[str, Any]] = []
    for r in rows:
        scenes.append({
            "scene_id": r["scene_id"],
            "scene_seq": int(r["scene_seq"]),
            "place": r["place_name"],
            "timezone": r["timezone_name"],
            "text": (r["scene_text"] or "").strip()
        })

    return {
        "meta": dict(meta),
        "scenes": scenes
    }

# -------------------------------------------------
# Step 2: 요약(KO) + 장면 텍스트(EN) 생성
# -------------------------------------------------

import re

def slug(s: str) -> str:
    s = (s or "").strip()
    # 공백→_ , 한글/영문/숫자/언더스코어/하이픈만 남기기
    s = re.sub(r"\s+", "_", s)
    s = re.sub(r"[^0-9A-Za-z가-힣_-]", "", s)
    return s

def build_bg_filename(place_name: str, timezone_name: str) -> str:
    # 규칙: placeName_timzoneName.png  (요청대로, 오타 포함 규칙 그대로)
    return f"{slug(place_name)}/{slug(place_name)}_{slug(timezone_name)}.png"

def load_background_part(place_name: str, timezone_name: str) -> tuple[dict | None, str | None]:
    """
    배경 이미지를 읽어 Gemini input part로 변환.
    return: ({"inline_data": {...}}, absolute_path) 또는 (None, None)
    """
    fname = build_bg_filename(place_name, timezone_name)
    path = os.path.join(settings.BACKGROUND_DIR, fname)
    if not os.path.isfile(path):
        return None, None
    with open(path, "rb") as f:
        b64 = base64.b64encode(f.read()).decode("utf-8")
    part = {
        "inline_data": {
            "mime_type": "image/png",
            "data": b64
        }
    }
    return part, path

def _pluck_json(s: str) -> str:
    # ```json ... ``` 래핑 혹은 앞뒤 노이즈 제거
    fence = re.search(r"```(?:json)?\s*(\{.*?\})\s*```", s, re.S | re.I)
    if fence:
        return fence.group(1)
    # 첫 { 부터 마지막 } 까지 억지 추출 (fail-safe)
    start = s.find("{")
    end = s.rfind("}")
    if start != -1 and end != -1 and end > start:
        return s[start:end+1]
    return s
_HANGUL_REGEX = re.compile(r"[\u3131-\u318E\uAC00-\uD7A3]")

def contains_korean(s: str) -> bool:
    return bool(_HANGUL_REGEX.search(s or ""))

async def to_korean_1to3_sentences(text_en: str) -> str:
    """
    영어 장면 설명을 1~3문장 한국어 내레이션으로 변환 (TEXT only).
    """
    instruction = (
        "다음 영어 장면 설명을 1~3문장의 자연스러운 한국어 내레이션으로 바꿔 주세요. "
        "반드시 한국어 문장만 출력하고, 따옴표나 설명은 넣지 마세요."
    )
    data = await _gemini_generate(
        parts=[{"text": instruction + "\n\n" + (text_en or "")}],
        modalities=["TEXT"],
        max_tokens=200,
        temperature=0.4,
        response_mime="text/plain"
    )
    text = _gemini_extract_text(data).strip().strip("\"'“”‘’")
    return text

async def generate_summary_and_pages_en(bundle: Dict[str, Any]) -> Dict[str, Any]:
    instruction = (
        "당신은 4-7세용 그림책 작가입니다. 아래 시나리오(장면별 텍스트/장소/시간대)를 바탕으로 "
        "한국어 요약과 영어 장면 텍스트를 생성하세요. 반드시 JSON으로만 반환합니다.\n\n"
        "반환 스키마(JSON only):\n"
        "{\n"
        "  \"title_ko\": \"(선택) 한국어 제목\",\n"
        "  \"summary_ko\": \"한국어 요약(2-4문장)\",\n"
        "  \"pages\": [ { \"scene_seq\": 1, \"text_en\": \"1-3 sentences in English\" }, ... ]\n"
        "}\n"
        "추가 설명/주석 금지."
    )
    payload_text = json.dumps({
        "scenario_meta": bundle["meta"],
        "scenes": bundle["scenes"]
    }, ensure_ascii=False)

    data = await _gemini_generate(
        parts=[{"text": instruction + "\n\n" + payload_text}],
        modalities=["TEXT"],              # ✅ 텍스트만
        max_tokens=1600,
        temperature=0.7,
        response_mime="application/json"  # ✅ JSON 강제
    )
    content = _gemini_extract_text(data)
    if not content:
        raise HTTPException(status_code=500, detail="Gemini returned empty text")

    try:
        plan = json.loads(_pluck_json(content))
    except Exception:
        raise HTTPException(status_code=500, detail="Gemini did not return valid JSON")

    pages = plan.get("pages") or []
    plan["pages"] = [
        {"scene_seq": int(p.get("scene_seq") or i + 1), "text_en": (p.get("text_en") or "").strip()}
        for i, p in enumerate(pages)
    ]
    return plan

# -------------------------------------------------
# Step 3: (영문 장면 텍스트 →) 한국어 장면 텍스트 + 삽화 동시 생성
# -------------------------------------------------
import uuid, pprint

def _debug_dump_response(data: dict, tag: str):
    try:
        ensure_dir(str(BASE_DIR / "data" / "debug"))
        fn = BASE_DIR / "data" / "debug" / f"{tag}_{uuid.uuid4().hex}.json"
        with open(fn, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
    except:
        pass

IMAGEN_PREDICT_URL = (
    f"https://gms.ssafy.io/gmsapi/generativelanguage.googleapis.com/"
    f"v1beta/models/imagen-3.0-generate-002:predict?key={settings.GMS_KEY}"
)

async def imagen3_fallback(prompt_en: str, out_path: str):
    """
    Gemini가 이미지를 돌려주지 않을 때 Imagen 3로 1회 폴백.
    """
    body = {
        "instances": [
            {"prompt": prompt_en}
        ],
        "parameters": {
            # 필요시 size/topK 등 파라미터 추가 가능
        }
    }
    async with httpx.AsyncClient(timeout=180) as client:
        r = await client.post(IMAGEN_PREDICT_URL, json=body, headers={"Content-Type": "application/json"})
        if r.status_code >= 400:
            raise HTTPException(status_code=500, detail=f"Imagen fallback failed: {r.status_code} {r.text}")
        data = r.json()

    # Imagen 3 응답 파싱 (images[0].bytesBase64Encoded 형식)
    # 문서/샘플에 따라 "predictions[0].bytesBase64Encoded" 또는 "images" 배열일 수 있음.
    # 가장 흔한 케이스 2가지를 순서대로 시도:
    b64 = None
    pred = (data.get("predictions") or [None])[0] if isinstance(data.get("predictions"), list) else None
    if isinstance(pred, dict):
        b64 = pred.get("bytesBase64Encoded") or pred.get("image") or pred.get("img")

    if not b64:
        images = data.get("images") or []
        if images and isinstance(images[0], dict):
            b64 = images[0].get("bytesBase64Encoded") or images[0].get("data")

    if not b64:
        _debug_dump_response(data, "imagen3_image_none")
        raise HTTPException(status_code=500, detail="Imagen fallback returned no image")

    img_bytes = base64.b64decode(b64)
    save_image_bytes(img_bytes, out_path)



async def gen_ko_text_and_image_from_en(
    scene_text_en: str,
    style_key: str | None,
    out_path: str,
    background_part: dict | None = None
) -> str:
    img_prompt_en = to_illustration_prompt(
        scene_text_en=scene_text_en,
        character_brief_en=DEFAULT_CHAR_BRIEF_EN,
        style_key=style_key
    )

    # ✅ 배경 참조 지시를 아주 명확히
    task_text = (
        "Use the provided image as a background/style reference: "
        "match its overall palette, lighting, and simple layout, but redraw in a child-friendly picture-book style. "
        "Do NOT include any text, logos, or watermarks. "
        "Keep the composition clear and the main child character consistent. "
        "Generate at least ONE image.\n\n"
        "In the TEXT modality, output ONLY the Korean narration (1-3 sentences) without quotes."
    )

    parts = []
    if background_part:           # ✅ 배경 이미지를 먼저 넣고
        parts.append(background_part)
    parts.append({"text": img_prompt_en + "\n\n" + task_text})

    data = await _gemini_generate(
        parts=parts,
        modalities=["TEXT", "IMAGE"],
        max_tokens=256,
        temperature=0.6
    )

    # TEXT → 한국어만 남기기 (영어면 재변환)
    ko_text = _gemini_extract_text(data).strip().strip("\"'“”‘’")
    if not contains_korean(ko_text):
        ko_text = await to_korean_1to3_sentences(scene_text_en)
    if not contains_korean(ko_text):
        ko_text = "아이들이 익숙한 배경에서 따뜻한 분위기로 즐겁게 놉니다."

    # IMAGE
    images = _gemini_extract_images(data)
    if not images:
        # 필요시 폴백: await imagen3_fallback(img_prompt_en, out_path)
        raise HTTPException(status_code=500, detail="No image returned from Gemini")

    _, b64 = images[0]
    img_bytes = base64.b64decode(b64)
    save_image_bytes(img_bytes, out_path)
    return ko_text




# -------------------------------------------------
# Step 4: DB 저장 (tales / tale_pages)
# -------------------------------------------------
def insert_tale_and_pages(session, scenario_id: int, subject_id: int, user_id: int,
                          title_ko: str | None, summary_ko: str | None,
                          cover_relpath: str | None,
                          pages: List[Dict[str, Any]]) -> int:
    """
    tales에 1건 insert, tale_pages에 N건 insert
    cover_relpath: 저장된 표지 이미지의 상대경로(또는 URL) - 없으면 None
    pages: [{scene_seq, text (KO), artwork_path}]
    return: tale_id
    """
    reaction_img = "/images/reactions/default.png"  # 실제 존재 경로로 교체 권장

    result = session.execute(text("""
        INSERT INTO tales (scenario_id, tale_title, tale_cover, publish, tale_summary, tale_date,
                           subject_id, user_id, reaction_img, tale_state)
        VALUES (:scenario_id, :tale_title, :tale_cover, 1, :tale_summary, NOW(),
                :subject_id, :user_id, :reaction_img, 0)
    """), {
        "scenario_id": scenario_id,
        "tale_title": (title_ko or "제목 미정")[:50],
        "tale_cover": (cover_relpath[:255] if cover_relpath else None),
        "tale_summary": summary_ko or "",
        "subject_id": subject_id,
        "user_id": user_id,
        "reaction_img": reaction_img
    })
    session.flush()
    tale_id = result.lastrowid
    if not tale_id:
        tale_id = session.execute(text("SELECT LAST_INSERT_ID() AS id")).scalar()

    for p in pages:
        session.execute(text("""
            INSERT INTO tale_pages (scene_seq, tale_id, scene_artwork, scene_text)
            VALUES (:scene_seq, :tale_id, :art, :txt)
        """), {
            "scene_seq": int(p["scene_seq"]),
            "tale_id": tale_id,
            "art": (p["artwork_path"] or "")[:255],
            "txt": p.get("text", "")
        })

    session.commit()
    return tale_id

# --- TEXT only: 영문 장면 설명 → 한국어 1~3문장 ---
async def gen_korean_narration_only(
    scene_text_en: str,
    background_hint_ko: str | None = None,
) -> str:
    instruction = (
        "당신은 4-7세용 그림책 내레이터입니다. "
        "다음 영어 장면 설명을 1~3문장의 자연스러운 한국어 내레이션으로 바꿔 주세요. "
        "반드시 한국어 문장만 출력하고, 따옴표나 설명은 넣지 마세요."
    )
    if background_hint_ko:
        instruction += f"\n\n참고(배경 힌트): {background_hint_ko}"

    data = await _gemini_generate(
        parts=[{"text": instruction + "\n\n" + (scene_text_en or "")}],
        modalities=["TEXT"],
        max_tokens=200,
        temperature=0.4,
        response_mime="text/plain"
    )
    text = _gemini_extract_text(data).strip().strip("\"'“”‘’")

    # 안전망: 한글이 아니면 한 번 더 변환 시도
    if not contains_korean(text):
        text = await to_korean_1to3_sentences(scene_text_en)
    if not contains_korean(text):
        text = "아이들이 익숙한 배경에서 따뜻한 분위기로 즐겁게 놉니다."
    return text


# --- IMAGE only: 영문 장면 설명 → 삽화(이미지 파일 저장) ---
async def gen_illustration_image_only(
    scene_text_en: str,
    style_key: str | None,
    out_path: str,
    background_part: dict | None = None
) -> None:
    img_prompt_en = to_illustration_prompt(
        scene_text_en=scene_text_en,
        character_brief_en=DEFAULT_CHAR_BRIEF_EN,
        style_key=style_key
    )
    img_task = (
        "Use the provided image (if any) as a background/style reference: "
        "match its palette, lighting, and simple layout, but redraw in a child-friendly picture-book style. "
        "No text, logos, or watermarks. Clear subject focus, minimal background clutter."
    )

    parts = []
    if background_part:
        parts.append(background_part)
    else:
        # 🔹 배경 없을 때 로그 남김
        print(f"[WARNING] No background image found for: {scene_text_en[:50]}...")

    parts.append({"text": img_prompt_en + "\n\n" + img_task})

    # 1) Gemini(IMAGE) 시도
    try:
        data = await _gemini_generate(
            parts=parts,
            modalities=["IMAGE"],
            temperature=0.6
        )
        _debug_dump_response(data, "gemini_image_raw")

        images = _gemini_extract_images(data)
        if not images:
            raise RuntimeError("no_image_parts")

        _, b64 = images[0]
        img_bytes = base64.b64decode(b64)
        save_image_bytes(img_bytes, out_path)
        return

    except Exception as e:
        _debug_dump_response({"error": repr(e)}, "gemini_image_fail")

    # Gemini 실패 시 폴백
    await imagen3_fallback(img_prompt_en, out_path)

async def gen_cover_image_only(
    title_ko: str,
    summary_ko: str,
    first_scene_text_en: str | None,
    style_key: str | None,
    out_path: str,
    background_part: dict | None = None
) -> None:
    base_prompt = to_illustration_prompt(
        scene_text_en=(first_scene_text_en or "A warm, welcoming scene for a children's picture book cover."),
        character_brief_en=DEFAULT_CHAR_BRIEF_EN,
        style_key=style_key
    )
    cover_directives = """
    FRONT COVER illustration for a children's picture book.
    Centered iconic composition, strong silhouette, generous negative space.
    Soft, welcoming palette; cohesive with interior pages.
    Do NOT include any text, letters, title, logos, or watermarks on the image.
    """

    parts = []
    if background_part:
        parts.append(background_part)
    else:
        print("[COVER][WARN] No background image. Generating cover without bg.")

    parts.append({"text": base_prompt + "\n\n" + cover_directives})

    try:
        data = await _gemini_generate(parts=parts, modalities=["IMAGE"], temperature=0.6)
        _debug_dump_response(data, "gemini_cover_raw")
        images = _gemini_extract_images(data)
        if not images:
            raise RuntimeError("no_cover_image_parts")
        _, b64 = images[0]
        save_image_bytes(base64.b64decode(b64), out_path)
        return
    except Exception as e:
        _debug_dump_response({"error": repr(e)}, "gemini_cover_fail")

    # 폴백: Imagen 3
    await imagen3_fallback(base_prompt + "\n\n" + cover_directives, out_path)


# -------------------------------------------------
# API: 그림책 생성 (1~4)
# -------------------------------------------------
@app.post("/scenarios/{scenario_id}/generate-picturebook")
async def generate_picturebook(
    scenario_id: int,
    style: str = Query(
        default="pastel_painting",
        description="아트 스타일 프리셋(technical_pencil|charcoal|color_pencil|pastel_painting|digital_art|art_deco_poster|watercolor_gouache)"
    )
):
    session = SessionLocal()
    try:
        # 1) DB에서 시나리오 번들 가져오기
        bundle = fetch_scenario_bundle(session, scenario_id)
        scene_meta = {s["scene_seq"]: {"place": s["place"], "timezone": s["timezone"]} for s in bundle["scenes"]}
        subject_id = int(bundle["meta"]["subject_id"])
        user_id = int(bundle["meta"]["user_id"])
        scenario_name = bundle["meta"].get("scenario_name")

        # 2) 요약(KO) + 장면 텍스트(EN) 생성
        plan = await generate_summary_and_pages_en(bundle)
        title_ko = plan.get("title_ko") or scenario_name or "제목 미정"
        summary_ko = plan.get("summary_ko") or ""
        pages_en = plan.get("pages") or []

        # 3) 파일 베이스 디렉토리 구성
        tale_uuid = str(uuid.uuid4())
        base_dir = os.path.join(settings.IMAGE_SAVE_DIR, "tales", tale_uuid)
        ensure_dir(base_dir)

        # 3-0) 표지 생성 (첫 장면 메타/텍스트를 가벼운 힌트로 사용)
        cover_path = os.path.join(base_dir, "cover.png")
        cover_url  = f"/illustrations/tales/{tale_uuid}/cover.png"
        first_scene_en = (pages_en[0].get("text_en") if pages_en else "") or ""
        first_seq = int(pages_en[0].get("scene_seq") or 1) if pages_en else 1
        first_meta = scene_meta.get(first_seq) if scene_meta else None

        cover_bg_part = None
        if first_meta:
            cover_bg_part, _ = load_background_part(first_meta["place"], first_meta["timezone"])
            if not cover_bg_part:
                print(f"[COVER][WARN] No bg for place={first_meta['place']} tz={first_meta['timezone']}")
        else:
            print("[COVER][WARN] No first scene meta; generating without bg.")

        await gen_cover_image_only(
            title_ko=title_ko,
            summary_ko=summary_ko,
            first_scene_text_en=first_scene_en,
            style_key=style,
            out_path=cover_path,
            background_part=cover_bg_part
        )

        # 3-1) 각 장면: 텍스트/이미지 따로 생성
        out_pages: List[Dict[str, Any]] = []
        for i, p in enumerate(pages_en):
            seq = int(p.get("scene_seq") or i + 1)
            text_en = p.get("text_en") or ""
            page_path = os.path.join(base_dir, f"page_{seq}.png")

            # 배경 로딩
            bg_part = None
            meta = scene_meta.get(seq)
            if meta:
                bg_part, bg_path = load_background_part(meta["place"], meta["timezone"])
                if not bg_part:
                    print(f"[PAGE][WARN] seq={seq} bg missing for place={meta['place']} tz={meta['timezone']}")
                else:
                    print(f"[PAGE][OK]   seq={seq} bg={bg_path}")

            # 3-1) 텍스트만 (KO 내레이션)
            bg_hint = f"장소: {meta['place']}, 시간대: {meta['timezone']}" if meta else None
            ko_text = await gen_korean_narration_only(text_en, bg_hint)

            # 3-2) 이미지(삽화)만
            try:
                await gen_illustration_image_only(
                    scene_text_en=text_en,
                    style_key=style,
                    out_path=page_path,
                    background_part=bg_part
                )
            except Exception as e:
                _debug_dump_response({"scene_seq": seq, "error": str(e)}, "page_image_fail")
                # placeholder가 필요하면 여기서 저장/복사 로직 추가

            art_url = f"/illustrations/tales/{tale_uuid}/page_{seq}.png"
            out_pages.append({
                "scene_seq": seq,
                "text": ko_text,
                "artwork_path": art_url
            })

        # 4) DB 저장 (표지 경로 넣기)
        tale_id = insert_tale_and_pages(
            session=session,
            scenario_id=scenario_id,
            subject_id=subject_id,
            user_id=user_id,
            title_ko=title_ko,
            summary_ko=summary_ko,
            cover_relpath=cover_url,   # ← 표지 저장
            pages=out_pages
        )

    except HTTPException:
        session.rollback()
        raise
    except Exception as e:
        session.rollback()
        raise HTTPException(status_code=500, detail=f"Unexpected error: {e}")
    finally:
        session.close()

    return {
        "tale_id": tale_id,
        "title": title_ko,
        "summary": summary_ko,
        "cover": cover_url,  # ← 응답에도 표지 반환
        "pages": out_pages
    }



@app.get("/backgrounds/check")
def check_backgrounds():
    root_dir = Path(settings.BACKGROUND_DIR).resolve()
    files = [str(p) for p in root_dir.rglob("*.png")]
    return {
        "dir": str(root_dir),
        "count": len(files),
        "files": files
    }
