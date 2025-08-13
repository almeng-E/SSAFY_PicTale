import httpx
from typing import Optional, List, Dict, Any
from ..config import settings

# 모델 이름으로 라우팅 (기본: imagen)
MODEL = getattr(settings, "GMS_GEMINI_IMAGE_MODEL", "imagen-3.0-generate-002")
BASE  = "https://gms.ssafy.io/gmsapi/generativelanguage.googleapis.com/v1beta"

def _is_imagen(model: Optional[str] = None) -> bool:
    name = (model or MODEL or "").lower()
    return "imagen-3.0" in name or name.endswith(":predict") or "generate-002" in name

def _imagen_url(model: Optional[str] = None) -> str:
    m = (model or MODEL)
    # Imagen는 predict
    return f"{BASE}/models/{m}:predict?key={settings.GMS_KEY}"

def _gemini_url(model: Optional[str] = None) -> str:
    m = (model or MODEL)
    # Gemini는 generateContent
    return f"{BASE}/models/{m}:generateContent?key={settings.GMS_KEY}"

async def gemini_image_generate(
    parts: Optional[List[Dict[str, Any]]] = None,
    *,
    # 하위호환 파라미터들 (호출부에서 넘어와도 에러 안 나게 유지)
    want_text: bool = False,
    temperature: float = 0.6,
    # 새 파라미터 (Imagen)
    prompt: Optional[str] = None,
    sample_count: int = 1,
    model: Optional[str] = None,
) -> Dict[str, Any]:
    """
    하위호환 + 자동 라우팅:
    - Imagen 3.0: instances/parameters 구조 (prompt 사용)
    - Gemini generateContent: contents/parts 구조 (parts 사용)
    기존 호출부가 parts, want_text를 넘겨도 안전합니다.
    """
    use_imagen = _is_imagen(model)

    async with httpx.AsyncClient(timeout=90) as client:
        if use_imagen:
            # -------- Imagen 경로 --------
            # prompt 우선, 없으면 parts에서 text만 모아서 하나의 prompt로 합치기
            if not prompt:
                texts = []
                for p in (parts or []):
                    t = p.get("text")
                    if t:
                        texts.append(t)
                prompt = "\n\n".join(texts) if texts else ""

            payload = {
                "instances": [{"prompt": prompt or ""}],
                "parameters": {"sampleCount": max(1, int(sample_count))},
            }
            r = await client.post(_imagen_url(model), json=payload, headers={"Content-Type": "application/json"})
            if r.status_code != 200:
                raise RuntimeError(f"Imagen gen failed: {r.status_code} {r.text}")
            return r.json()
        else:
            # -------- Gemini 경로 --------
            _parts = parts
            if _parts is None:
                # prompt로 들어왔으면 parts로 변환
                _parts = [{"text": prompt}] if prompt else [{"text": ""}]
            payload = {
                "contents": [{"parts": _parts}],
                "generationConfig": {
                    "responseModalities": ["Text", "Image"] if want_text else ["Image"],
                    "temperature": float(temperature),
                },
            }
            r = await client.post(_gemini_url(model), json=payload, headers={"Content-Type": "application/json"})
            if r.status_code != 200:
                raise RuntimeError(f"Gemini gen failed: {r.status_code} {r.text}")
            return r.json()

def gemini_image_extract_images(data: Dict[str, Any]) -> List[str]:
    """
    Imagen/Gemini 응답 모두 지원해서 base64 배열로 반환
    - Imagen: predictions[].bytesBase64Encoded
    - Gemini: candidates[].content.parts[].inlineData.data
    """
    out: List[str] = []

    # Imagen 응답
    for pred in (data.get("predictions") or []):
        b64 = pred.get("bytesBase64Encoded")
        if b64:
            out.append(b64)

    # Gemini 응답
    for cand in (data.get("candidates") or []):
        for part in (cand.get("content", {}).get("parts") or []):
            inline = part.get("inlineData")
            if inline and str(inline.get("mimeType", "")).startswith("image/"):
                b64 = inline.get("data")
                if b64:
                    out.append(b64)

    return out
