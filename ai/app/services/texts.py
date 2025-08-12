# import json, re
# from fastapi import HTTPException
# from typing import Dict, Any
# from ..clients.gemini import gemini_generate, gemini_extract_text
#
# _HANGUL_REGEX = re.compile(r"[\u3131-\u318E\uAC00-\uD7A3]")
# def contains_korean(s: str) -> bool: return bool(_HANGUL_REGEX.search(s or ""))
#
# async def to_korean_1to3_sentences(text_en: str) -> str:
#     instruction = ("다음 영어 장면 설명을 1~3문장의 자연스러운 한국어 내레이션으로 바꿔 주세요. "
#                    "반드시 한국어 문장만 출력하고, 따옴표나 설명은 넣지 마세요.")
#     data = await gemini_generate(
#         parts=[{"text": instruction + "\n\n" + (text_en or "")}],
#         modalities=["TEXT"],
#         max_tokens=200,
#         temperature=0.4,
#         response_mime="text/plain"
#     )
#     return gemini_extract_text(data).strip().strip("\"'“”‘’")
#
# async def gen_korean_narration_only(scene_text_en: str, background_hint_ko: str | None = None) -> str:
#     instruction = ("당신은 4-7세용 그림책 내레이터입니다. "
#                    "다음 영어 장면 설명을 1~3문장의 자연스러운 한국어 내레이션으로 바꿔 주세요. "
#                    "반드시 한국어 문장만 출력하고, 따옴표나 설명은 넣지 마세요.")
#     if background_hint_ko:
#         instruction += f"\n\n참고(배경 힌트): {background_hint_ko}"
#
#     data = await gemini_generate(
#         parts=[{"text": instruction + "\n\n" + (scene_text_en or "")}],
#         modalities=["TEXT"],
#         max_tokens=200,
#         temperature=0.4,
#         response_mime="text/plain"
#     )
#     text = gemini_extract_text(data).strip().strip("\"'“”‘’")
#     if not contains_korean(text):
#         text = await to_korean_1to3_sentences(scene_text_en)
#     return text if contains_korean(text) else "아이들이 익숙한 배경에서 따뜻한 분위기로 즐겁게 놉니다."
#
# def _pluck_json(s: str) -> str:
#     fence = re.search(r"```(?:json)?\s*(\{.*?\})\s*```", s, re.S | re.I)
#     if fence: return fence.group(1)
#     start, end = s.find("{"), s.rfind("}")
#     return s[start:end+1] if start != -1 and end > start else s
#
# async def generate_summary_and_pages_en(bundle: Dict[str, Any]) -> Dict[str, Any]:
#     instruction = (
#         "당신은 4-7세용 그림책 작가입니다. 아래 시나리오(장면별 텍스트/장소/시간대)를 바탕으로 "
#         "한국어 요약과 영어 장면 텍스트를 생성하세요. 반드시 JSON으로만 반환합니다.\n\n"
#         "{ \"title_ko\":\"(선택) 한국어 제목\", \"summary_ko\":\"한국어 요약(2-4문장)\", "
#         "\"pages\":[ {\"scene_seq\":1, \"text_en\":\"1-3 sentences in English\"} ] }"
#     )
#     payload_text = json.dumps({"scenario_meta": bundle["meta"], "scenes": bundle["scenes"]}, ensure_ascii=False)
#     data = await gemini_generate(
#         parts=[{"text": instruction + "\n\n" + payload_text}],
#         modalities=["TEXT"],
#         max_tokens=1600,
#         temperature=0.7,
#         response_mime="application/json"
#     )
#     content = gemini_extract_text(data)
#     if not content: raise HTTPException(status_code=500, detail="Gemini returned empty text")
#     try:
#         plan = json.loads(_pluck_json(content))
#     except Exception:
#         raise HTTPException(status_code=500, detail="Gemini did not return valid JSON")
#
#     pages = plan.get("pages") or []
#     plan["pages"] = [{"scene_seq": int(p.get("scene_seq") or i+1), "text_en": (p.get("text_en") or "").strip()} for i, p in enumerate(pages)]
#     return plan


# app/services/texts.py
import json, re, httpx
from typing import Dict, Any, List, Optional
from fastapi import HTTPException
from ..config import settings

_HANGUL_REGEX = re.compile(r"[\u3131-\u318E\uAC00-\uD7A3]")

def contains_korean(s: str) -> bool:
    return bool(_HANGUL_REGEX.search(s or ""))

async def _openai_chat(
    messages: List[Dict[str, str]],
    *,
    model: str | None = None,
    temperature: float = 0.4,
    max_tokens: int | None = None,
    response_format: str | None = None,  # "json_object" or None
) -> dict:
    url = f"{settings.GMS_OPENAI_BASE}/chat/completions"
    body: Dict[str, Any] = {
        "model": model or settings.GMS_TEXT_MODEL,
        "messages": messages,
        "temperature": temperature,
    }
    if max_tokens is not None:
        body["max_tokens"] = max_tokens
    if response_format:
        body["response_format"] = {"type": response_format}

    headers = {
        "Authorization": f"Bearer {settings.GMS_KEY}",
        "Content-Type": "application/json",
    }

    async with httpx.AsyncClient(timeout=60) as client:
        r = await client.post(url, headers=headers, json=body)
        if r.status_code >= 400:
            raise HTTPException(500, f"OpenAI chat failed: {r.status_code} {r.text}")
        return r.json()

def _pluck_json(s: str) -> str:
    fence = re.search(r"```(?:json)?\s*(\{.*?\})\s*```", s, re.S | re.I)
    if fence:
        return fence.group(1)
    start = s.find("{"); end = s.rfind("}")
    if start != -1 and end != -1 and end > start:
        return s[start:end+1]
    return s

# --- 텍스트만: 영어 → 한국어 1~3문장 ---
async def gen_korean_narration_only(scene_text_en: str, background_hint_ko: str | None = None) -> str:
    sys = {
        "role": "system",
        "content": (
            "You are a Korean narrator for a children's picture book (ages 4–7). "
            "Rewrite the user's English scene description into 1–3 Korean sentences. "
            "Output ONLY Korean sentences, no quotes or extra explanations."
        ),
    }
    user_txt = scene_text_en or ""
    if background_hint_ko:
        user_txt += f"\n\n[배경 힌트] {background_hint_ko}"

    data = await _openai_chat(
        messages=[sys, {"role": "user", "content": user_txt}],
        temperature=0.4,
        max_tokens=220,
    )
    text = (data["choices"][0]["message"]["content"] or "").strip().strip("\"'“”‘’")
    if not contains_korean(text):
        # 안전망: 그래도 영문이면 짧게 고정 한글 문장
        text = "아이들이 익숙한 배경에서 따뜻한 분위기로 즐겁게 놉니다."
    return text

# --- 요약(KO) + 장면 영어 텍스트(JSON) ---
async def generate_summary_and_pages_en(bundle: Dict[str, Any]) -> Dict[str, Any]:
    schema = (
        '{ "title_ko": "(optional Korean title)", '
        '"summary_ko": "2-4 sentences in Korean", '
        '"pages": [ { "scene_seq": 1, "text_en": "1-3 sentences in English" } ] }'
    )
    sys = {
        "role": "system",
        "content": (
            "You are a picture-book writer (ages 4–7). "
            "Return ONLY a JSON object that matches the given schema. "
            "No extra text, no markdown."
        ),
    }
    user = {
        "role": "user",
        "content": (
            "Create a Korean summary and English scene texts from the following scenario. "
            "Schema:\n" + schema + "\n\n" + json.dumps(
                {"scenario_meta": bundle["meta"], "scenes": bundle["scenes"]},
                ensure_ascii=False
            )
        ),
    }

    data = await _openai_chat(
        messages=[sys, user],
        temperature=0.7,
        max_tokens=1600,
        response_format="json_object",  # ✅ JSON 강제
    )
    content = data["choices"][0]["message"]["content"]
    try:
        plan = json.loads(_pluck_json(content))
    except Exception:
        raise HTTPException(500, "OpenAI did not return valid JSON")

    pages = plan.get("pages") or []
    plan["pages"] = [
        {"scene_seq": int(p.get("scene_seq") or i + 1), "text_en": (p.get("text_en") or "").strip()}
        for i, p in enumerate(pages)
    ]
    return plan

async def generate_plan_with_prompts(
    bundle: Dict[str, Any],
    *,
    protagonist_hint_en: Optional[str] = None,          # 예: "a grey wolf" / "a duck" / "a little boy"
    protagonist_captions: Optional[List[str]] = None,   # word_img 캡션들(영문) 있으면 넣어줘
) -> Dict[str, Any]:
    """
    gpt-4o-mini로 책 기획을 생성한다.
    - title_ko
    - summary_ko (2~4문장)
    - character_brief_en: 한 번만 정의되는 '주인공 설계서' (아주 자세함)
    - pages: [{scene_seq, plot_en, prompt_en}]
      * prompt_en: 각 장면 삽화 프롬프트(상세 구성/연출/배경/조명/카메라/주인공 고정 스펙 복기).
      * 절대 스타일/매체 단어 넣지 말 것(스타일은 이미지 단계에서 래핑).
    """
    # ---- 스키마(응답 강제) ----
    schema = (
        '{ "title_ko": "(optional Korean title)", '
        '"summary_ko": "2-4 sentences in Korean", '
        '"character_brief_en": "the canonical protagonist spec in English", '
        '"pages": [ { '
        '"scene_seq": 1, '
        '"plot_en": "1-3 sentences describing what happens", '
        '"prompt_en": "very detailed illustrator prompt WITHOUT style/medium words" '
        "} ] }"
    )

    # ---- 주인공 힌트 정리 ----
    char_hints = []
    if protagonist_hint_en:
        char_hints.append(protagonist_hint_en.strip())
    if protagonist_captions:
        # 캡션 여러 개면 문장으로 합쳐 전달
        cap = "; ".join([c.strip() for c in protagonist_captions if c and c.strip()])
        if cap:
            char_hints.append(f"Captions: {cap}")
    char_hint_block = (
        "Known protagonist hints -> " + " | ".join(char_hints)
        if char_hints else
        "If hints are missing, infer a SINGLE protagonist from the scenario and lock their species/identity."
    )

    # ---- 시스템 지시문: 극도로 자세한 프롬프트를 요구 ----
    sys = {
        "role": "system",
        "content": (
            "You are a senior children's picture-book writer (ages 4–7). "
            "Return ONLY a JSON matching the schema; no markdown/comments.\n"
            "Rules:\n"
            "1) `character_brief_en`: Immutable main character spec (species/human, age, gender, scale, body proportions, "
            "face/skin/eye/hair/fur, distinct features, outfit, base colors, unique accessory, recurring prop, expression, posture). "
            "Follow scenario hints if given.\n"
            "2) Each page `prompt_en` = Long composition brief, no style/medium words. Format:\n"
            "   [MAIN CHARACTER] recap from character_brief_en in 1–2 sentences\n"
            "   [ACTION] what protagonist is doing/interacting\n"
            "   [SETTING] key environment elements\n"
            "   [LIGHTING] match time/weather\n"
            "   [FRAMING] camera distance/angle, subject focus\n"
            "   [BACKGROUND MINIMALISM] low clutter\n"
            "   [NO-TEXT] no letters or labels\n"
            "3) Keep protagonist fully consistent across all pages."
        ),
    }

    # ---- 사용자 프롬프트: 시나리오 + 힌트 ----
    user_payload = {
        "scenario_meta": bundle["meta"],
        "scenes": bundle["scenes"],
        "protagonist_hint": char_hint_block
    }
    user = {
        "role": "user",
        "content": (
                "Make Korean summary, character spec, and per-scene English plot & prompts. "
                "Schema:\n" + schema + "\n\n"
                                       "Scenario:\n" + json.dumps(user_payload, ensure_ascii=False)
        ),
    }

    body = {
        "model": settings.GMS_TEXT_MODEL,        # e.g., "gpt-4o-mini"
        "messages": [sys, user],
        "temperature": 0.65,
        "max_tokens": 2200,
        "response_format": {"type": "json_object"},
    }
    url = f"{settings.GMS_OPENAI_BASE}/chat/completions"
    headers = {
        "Authorization": f"Bearer {settings.GMS_KEY}",
        "Content-Type": "application/json",
    }

    async with httpx.AsyncClient(timeout=90) as client:
        r = await client.post(url, headers=headers, json=body)
        if r.status_code >= 400:
            raise HTTPException(500, f"OpenAI chat failed: {r.status_code} {r.text}")
        data = r.json()

    content = data["choices"][0]["message"]["content"]
    try:
        plan = json.loads(content)
    except Exception:
        raise HTTPException(500, "OpenAI did not return valid JSON")

    # 정규화
    pages_in = plan.get("pages") or []
    norm_pages = []
    for i, p in enumerate(pages_in):
        norm_pages.append({
            "scene_seq": int(p.get("scene_seq") or i + 1),
            "plot_en": (p.get("plot_en") or "").strip(),
            "prompt_en": (p.get("prompt_en") or "").strip(),   # 매우 자세한 삽화 프롬프트
        })
    plan["pages"] = norm_pages
    plan["character_brief_en"] = (plan.get("character_brief_en") or "").strip()

    print("=== AI Raw Response ===")
    print(plan)

    return plan


