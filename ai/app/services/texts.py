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

async def gen_korean_narration_only(scene_text_en: str, background_hint_ko: str | None = None) -> str:
    sys = {
        "role": "system",
        "content": (
            "역할: 4–7세 그림책 작가이자 따뜻한 내레이터.\n"
            "목표: 영어 장면 설명을 1~3문장의 한국어 그림책 문체로 바꿔 출력.\n"
            "문체 규칙:\n"
            "  - 설명/배경 문장은 반드시 ‘~요’로 끝낼 것.\n"
            "  - 등장인물의 대사는 따옴표로 표시하고, 4–7세 아이 말투로 자연스럽게 끝맺되 ‘~요’는 쓰지 말 것.\n"
            "    (예: “우리도 해 보자!”, “고마워!”, “같이 가자!”)\n"
            "  - 불필요한 설명형 ‘~다는’은 사용하지 말 것(꼭 필요할 때만 예외).\n"
            "  - 짧고 리듬감 있게, 의성어·의태어를 적절히 사용.\n"
            "교훈 처리:\n"
            "  - 친절/나눔/호기심/감사 중 하나의 긍정적 가치를 장면 행동과 감정 속에 자연스럽게 스며들게 할 것(가르치듯 말하지 말 것).\n"
            "마지막 장면일 경우(입력 내용이 그렇다면): 여운 있는 부드러운 마무리 느낌을 줄 것.\n"
            "출력: 한국어 문장만. 설명/지시어/주석 없음."
        ),
    }
    user_txt = scene_text_en or ""
    if background_hint_ko:
        user_txt += f"\n\n[배경 힌트] {background_hint_ko}"

    data = await _openai_chat(
        messages=[sys, {"role": "user", "content": user_txt}],
        temperature=0.55,
        max_tokens=220,
    )
    text = (data["choices"][0]["message"]["content"] or "").strip().strip("\"'“”‘’")
    if not contains_korean(text):
        text = "햇살이 가득 비치고 마음이 따뜻해져요."
    return text



async def generate_summary_and_pages_en(bundle: Dict[str, Any]) -> Dict[str, Any]:
    schema = (
        '{ "title_ko": "(optional Korean title)", '
        '"summary_ko": "2-4 sentences in Korean, warm and story-like", '
        '"pages": [ { "scene_seq": 1, "text_en": "1-3 sentences in English, in gentle picture-book style" } ] }'
    )
    sys = {
        "role": "system",
        "content": (
            "You are an experienced picture-book writer (ages 4–7).\n"
            "Style: gentle, rhythmic, vivid; read-aloud friendly; short sentences; show, don’t tell.\n"
            "Moral weaving:\n"
            "  - Infuse a positive value (kindness/sharing/curiosity/gratitude) across ALL scenes.\n"
            "  - Plant the seed early, reinforce through actions/feelings in the middle, and land with a soft, satisfying close in the final scene.\n"
            "  - Avoid didactic tone; let the moral emerge naturally from the child’s experience.\n"
            "Korean summary: warm, picture-book blurb tone (no ‘~다는’ unless essential).\n"
            "Final page: give a gentle sense of completion.\n"
            "Return ONLY one JSON object that matches the schema. No extra text or markdown."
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
        temperature=0.65,
        max_tokens=1600,
        response_format="json_object",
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
    protagonist_hint_en: Optional[str] = None,
    protagonist_captions: Optional[List[str]] = None,
) -> Dict[str, Any]:
    schema = (
        '{ "title_ko": "(optional Korean title)", '
        '"summary_ko": "1-2 sentences in Korean introducing the book, enticing the reader to read it", '
        '"character_brief_en": "the canonical protagonist spec in English", '
        '"pages": [ { '
        '"scene_seq": 1, '
        '"plot_en": "1-3 sentences describing what happens", '
        '"prompt_en": "long, detailed illustrator brief WITHOUT style/medium words" '
        "} ] }"
    )

    char_hints = []
    if protagonist_hint_en:
        char_hints.append(protagonist_hint_en.strip())
    if protagonist_captions:
        cap = "; ".join([c.strip() for c in protagonist_captions if c and c.strip()])
        if cap:
            char_hints.append(f"Captions: {cap}")
    char_hint_block = (
        "Known protagonist hints -> " + " | ".join(char_hints)
        if char_hints else
        "If hints are missing, infer ONE consistent protagonist and lock species/identity/proportions across all pages."
    )

    sys = {
        "role": "system",
        "content": (
            "역할: 4–7세용 그림책 시니어 작가 겸 아트 디렉터.\n"
            "출력: 반드시 하나의 JSON 객체만. 마크다운/주석 금지. 스키마 충실.\n"
            "언어: title_ko/summary_ko는 한국어, 나머지는 영어.\n"
            "summary_ko: 책의 줄거리가 아니라, 독자가 읽고 싶게 만드는 짧은 소개문(1~2문장)으로 작성.\n"
            "교훈(가치)을 전 장면에 자연스럽게 스며들게 할 것(Kindness/Sharing/Curiosity/Gratitude 중 택1). "
            "초반에 씨앗, 중반에 행동/감정으로 강화, 마지막 장면에서 포근하게 마무리.\n"
            "캐릭터 일관성: 종/연령/체형/색/소품/표정/자세/비율 고정.\n"
            "prompt_en 규칙(스타일/매체 단어 넣지 말 것):\n"
            "  - [MAIN CHARACTER] character_brief_en 핵심 1–2문장(이름/종/나이/성별/체형/색/소품/표정/자세).\n"
            "  - [ACTION] 구체적 행동과 상호작용(교훈이 ‘보이게’).\n"
            "  - [SETTING] 핵심 오브젝트(깔끔한 배경, 산만 요소 최소화).\n"
            "  - [LIGHTING] 시간대/날씨에 맞는 조명.\n"
            "  - [FRAMING] 거리/각도/포커스(주인공 선명, 텍스트/문자/워터마크 금지).\n"
            "마지막 장면: 시각적으로도 ‘끝남’을 느끼게(잔잔한 포즈/따뜻한 조명/정리된 구도)."
        ),
    }

    user_payload = {
        "scenario_meta": bundle["meta"],
        "scenes": bundle["scenes"],
        "protagonist_hint": char_hint_block
    }
    user = {
        "role": "user",
        "content": (
            "시나리오를 바탕으로 한국어 요약, 캐릭터 설계, 장면별 영어 plot_en/prompt_en을 생성하세요.\n"
            "교훈은 가르치듯 말하지 말고 행동·감정·상호작용으로 보여 주세요.\n"
            "반드시 아래 스키마의 JSON만 반환하세요:\n" + schema +
            "\n\nSCENARIO:\n" + json.dumps(user_payload, ensure_ascii=False)
        ),
    }

    body = {
        "model": settings.GMS_TEXT_MODEL,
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

    pages_in = plan.get("pages") or []
    norm_pages = []
    for i, p in enumerate(pages_in):
        norm_pages.append({
            "scene_seq": int(p.get("scene_seq") or i + 1),
            "plot_en": (p.get("plot_en") or "").strip(),
            "prompt_en": (p.get("prompt_en") or "").strip(),
        })
    plan["pages"] = norm_pages
    plan["character_brief_en"] = (plan.get("character_brief_en") or "").strip()
    return plan

