# app/services/backgrounds.py
from __future__ import annotations
import os
import io
import base64
from pathlib import Path
from typing import Optional, Tuple

from PIL import Image, UnidentifiedImageError

from ..config import settings

# 예: BACKGROUND_DIR = "C:/data/backgrounds"  또는 "/data/backgrounds"
BACKGROUND_DIR = getattr(settings, "BACKGROUND_DIR", None) or os.path.join(
    os.getcwd(), "data", "backgrounds"
)

_SUPPORTED_EXTS = (".png", ".jpg", ".jpeg", ".webp")


def _resolve_bg_path(place: Optional[str], timezone: Optional[str]) -> Optional[str]:
    """
    place/timezone로 배경 파일 경로를 추정합니다.
    우선순위:
      1) <BACKGROUND_DIR>/<place>/<place>_<timezone>.<ext>
      2) <BACKGROUND_DIR>/<place>/<place>.<ext> (timezone 없이)
    둘 다 없으면 None.
    """
    if not place:
        return None

    safe_place = str(place).strip().lower()
    safe_tz = str(timezone).strip().lower() if timezone else None

    base_dir = Path(BACKGROUND_DIR)
    place_dir = base_dir / safe_place

    # 1) place/place_timezone.ext
    if safe_tz:
        for ext in _SUPPORTED_EXTS:
            p = place_dir / f"{safe_place}_{safe_tz}{ext}"
            if p.exists():
                return str(p)

    # 2) place/place.ext
    for ext in _SUPPORTED_EXTS:
        p = place_dir / f"{safe_place}{ext}"
        if p.exists():
            return str(p)

    return None


def _load_and_resize_as_base64(
    file_path: str,
    max_width: int = 1024,
    target_format: str = "PNG",
    jpeg_quality: int = 85,
) -> str:
    """
    이미지를 열어서 max_width 기준으로 리사이즈 후 base64 문자열로 반환.
    target_format: "PNG" | "JPEG"
    """
    with Image.open(file_path) as img:
        # Convert to RGB if needed for JPEG
        if target_format.upper() == "JPEG" and img.mode in ("RGBA", "P"):
            img = img.convert("RGB")

        w, h = img.size
        if w > max_width:
            new_h = int(h * (max_width / w))
            img = img.resize((max_width, new_h), Image.LANCZOS)

        buf = io.BytesIO()
        if target_format.upper() == "JPEG":
            img.save(buf, format="JPEG", quality=jpeg_quality, optimize=True)
        else:
            # PNG(default)
            img.save(buf, format="PNG", optimize=True)

        b64 = base64.b64encode(buf.getvalue()).decode("utf-8")
        return b64


def load_background_part(
    place: Optional[str],
    timezone: Optional[str],
    max_width: int = 1024,
    prefer_jpeg: bool = False,
) -> Tuple[Optional[str], Optional[str]]:
    """
    배경 이미지를 찾아서 (base64 문자열, 파일 경로)를 반환합니다.
    - 이미지는 max_width 기준으로 리사이즈됩니다.
    - prefer_jpeg=True이면 JPEG로 인코딩(용량 더 작음), 기본은 PNG.
    - 파일을 못 찾거나, 로드 실패 시 (None, None) 반환.
    """
    path = _resolve_bg_path(place, timezone)
    if not path:
        print(f"[BG][WARN] No background found for place='{place}' tz='{timezone}' in {BACKGROUND_DIR}")
        return None, None

    try:
        target_format = "JPEG" if prefer_jpeg else "PNG"
        b64 = _load_and_resize_as_base64(path, max_width=max_width, target_format=target_format)
        print(f"[BG][OK] path={os.path.normpath(path)} resized<= {max_width}px, fmt={target_format}")
        return b64, os.path.normpath(path)
    except (FileNotFoundError, UnidentifiedImageError) as e:
        print(f"[BG][ERROR] Failed to load/parse image: {path} ({e})")
        return None, None
    except Exception as e:
        print(f"[BG][ERROR] Unexpected error for {path}: {e}")
        return None, None
