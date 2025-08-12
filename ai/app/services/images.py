# app/services/images.py
from __future__ import annotations

import base64
from typing import Optional

from fastapi import HTTPException

from ..clients.gemini import gemini_generate, gemini_extract_images
from ..utils.files import save_image_bytes

# -------------------------------------------------
# Style presets
# -------------------------------------------------
STYLE_PRESETS: dict[str, str] = {
    "technical_pencil": "A technical pencil drawing",
    "charcoal": "A charcoal drawing",
    "color_pencil": "A color pencil drawing",
    "pastel_painting": "A pastel painting",
    "digital_art": "A digital art illustration",
    "art_deco_poster": "An art deco poster",
    "watercolor_gouache": "A watercolor and gouache painting",
}


def normalize_style(key: Optional[str]) -> str:
    """입력 키를 정규화하고 미지정/미스매치 시 pastel_painting을 기본으로."""
    if not key:
        return "pastel_painting"
    k = key.strip().lower().replace("-", "_").replace(" ", "_")
    return k if k in STYLE_PRESETS else "pastel_painting"


# -------------------------------------------------
# Prompt builders
# -------------------------------------------------
def to_illustration_prompt(
    scene_text_en: str,
    character_brief_en: Optional[str],
    style_key: Optional[str],
) -> str:
    """
    이미지 생성용 메인 프롬프트. (스타일/톤/제약 조건 포함)
    character_brief_en: 주인공 외형/종/species 일관을 강제하는 핵심 문장.
    """
    style_phrase = STYLE_PRESETS[normalize_style(style_key)]
    char_line = f"Main character: {character_brief_en}." if character_brief_en else ""

    # ⚠️ 사람(아이)로 변형되는 문제를 막기 위해 부정 지시를 명시적으로 넣음
    return f"""
{style_phrase} of the scene.
Children's picture-book illustration; non-photorealistic, hand-painted look,
soft flat shading, thick outlines, rounded simple shapes,
pastel limited color palette, warm lighting, no photographic textures.

{char_line}
Scene: {scene_text_en}

Constraints:
- Single consistent protagonist across all pages.
- Preserve species and proportions exactly; do not change into other species.
- Do NOT add any human children unless explicitly requested.
- Not anthropomorphic unless specified (no clothes, human hands, or human posture if not requested).
- No text, letters, watermarks, or logos in the image.

Composition: clear subject focus, minimal background clutter.
    """.strip()


# -------------------------------------------------
# Image generation (page)
# -------------------------------------------------
async def gen_illustration_image_only(
    scene_text_en: Optional[str],
    style_key: Optional[str],
    out_path: str,
    background_part: Optional[dict] = None,
    prompt_en_override: Optional[str] = None,   # 텍스트 모델이 만든 장면용 프롬프트가 있으면 사용
    character_brief_en: Optional[str] = None,   # 주인공 일관성 브리프(필수 권장)
) -> bool:
    """
    한 장면 삽화를 생성해 파일로 저장.
    - 성공: True, 실패: False (예외 던지지 않음)
    """
    core = (prompt_en_override or scene_text_en or "").strip()
    if not core:
        print("[IMG][ERROR] Empty scene description/prompt.")
        return False

    prompt = to_illustration_prompt(core, character_brief_en, style_key)

    task_suffix = (
        "Use the provided image (if any) only as a background/style reference: "
        "match its palette, lighting and simple layout. "
        "Keep the protagonist consistent with the description above."
    )

    parts: list[dict] = []
    if background_part:
        parts.append(background_part)
    else:
        print("[IMG][WARN] No background image provided for this page.")

    parts.append({"text": f"{prompt}\n\n{task_suffix}"})

    try:
        data = await gemini_generate(parts=parts, modalities=["IMAGE"], temperature=0.6)
        images = gemini_extract_images(data)
        if not images:
            print("[IMG][WARN] Gemini returned no images.")
            return False

        _, b64 = images[0]
        save_image_bytes(base64.b64decode(b64), out_path)
        return True

    except Exception as e:
        # 폴백(Imagen 3 등) 사용하지 않고 실패로만 처리
        print(f"[IMG][ERROR] Gemini request failed: {e}")
        return False


# -------------------------------------------------
# Image generation (cover)
# -------------------------------------------------
async def gen_cover_image_only(
    title_ko: str,
    summary_ko: str,
    first_scene_text_en: Optional[str],
    style_key: Optional[str],
    out_path: str,
    background_part: Optional[dict] = None,
    character_brief_en: Optional[str] = None,
) -> bool:
    """
    표지 이미지를 생성해 파일로 저장.
    - 성공: True, 실패: False (예외 던지지 않음)
    """
    base_scene = first_scene_text_en or "A welcoming scene for a children's picture book cover."
    prompt = to_illustration_prompt(base_scene, character_brief_en, style_key)

    cover_directives = (
        "FRONT COVER illustration. Centered iconic composition, strong silhouette, generous negative space. "
        "Cohesive with interior pages, soft warm palette. "
        "Do NOT include any text, letters, title, logos, or watermarks."
    )

    parts: list[dict] = []
    # if background_part:
    #     parts.append(background_part)
    # else:
    #     print("[COVER][WARN] No background image for cover.")

    parts.append({"text": f"{prompt}\n\n{cover_directives}"})

    try:
        data = await gemini_generate(parts=parts, modalities=["IMAGE"], temperature=0.6)
        images = gemini_extract_images(data)
        if not images:
            print("[COVER][WARN] Gemini returned no images for cover.")
            return False

        _, b64 = images[0]
        save_image_bytes(base64.b64decode(b64), out_path)
        return True

    except Exception as e:
        print(f"[COVER][ERROR] Gemini request failed: {e}")
        return False
