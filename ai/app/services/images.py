# app/services/images.py
from __future__ import annotations

import base64
from typing import Optional

from fastapi import HTTPException

from ..clients.gemini import gemini_generate, gemini_extract_images
from ..utils.files import save_image_bytes
from ..clients.gemini_image import gemini_image_generate, gemini_image_extract_images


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
    prompt_en_override: Optional[str] = None,
    character_brief_en: Optional[str] = None,
) -> bool:
    core = (prompt_en_override or scene_text_en or "").strip()
    if not core:
        print("[IMG][ERROR] Empty scene description/prompt.")
        return False
    prompt = to_illustration_prompt(core, character_brief_en, style_key)
    parts = [{"text": prompt}]
    try:
        data = await gemini_image_generate(parts, want_text=False, temperature=0.6)
        imgs = gemini_image_extract_images(data)
        if not imgs: print("[IMG][WARN] Gemini returned no images."); return False
        save_image_bytes(base64.b64decode(imgs[0]), out_path)
        return True
    except Exception as e:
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
    background_part: Optional[dict] = None,    # ← 무시(배경 안 보냄)
    character_brief_en: Optional[str] = None,
) -> bool:
    base_scene = first_scene_text_en or "A welcoming scene for a children's picture book cover."
    prompt = to_illustration_prompt(base_scene, character_brief_en, style_key)
    cover_directives = (
        "FRONT COVER illustration. Centered iconic composition, strong silhouette, generous negative space. "
        "Cohesive with interior pages, soft warm palette. Do NOT include any text, letters, title, logos, or watermarks."
    )
    parts = [{"text": f"{prompt}\n\n{cover_directives}"}]
    try:
        data = await gemini_image_generate(parts, want_text=False, temperature=0.6, aspect_ratio="1:1")
        imgs = gemini_image_extract_images(data)
        if not imgs: print("[COVER][WARN] Gemini returned no images for cover."); return False
        save_image_bytes(base64.b64decode(imgs[0]), out_path)
        return True
    except Exception as e:
        print(f"[COVER][ERROR] Gemini request failed: {e}")
        return False
