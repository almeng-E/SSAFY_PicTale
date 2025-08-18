import httpx
from fastapi import HTTPException
from typing import List, Dict
from ..config import settings

GEMINI_BASE = "https://gms.ssafy.io/gmsapi/generativelanguage.googleapis.com"

async def gemini_generate(
    parts: list[dict],
    modalities: list[str],
    max_tokens: int | None = None,
    temperature: float | None = None,
    response_mime: str | None = None,
) -> dict:
    url = f"{GEMINI_BASE}/v1beta/models/{settings.GMS_GEMINI_MODEL}:generateContent?key={settings.GMS_KEY}"
    body = {
        "contents": [{"parts": parts}],
        "generationConfig": {"responseModalities": ["Text", "Image"]},
    }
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

def gemini_extract_text(data: dict) -> str:
    chunks: List[str] = []
    for cand in data.get("candidates", []) or []:
        for part in cand.get("content", {}).get("parts", []) or []:
            t = part.get("text")
            if t:
                chunks.append(t.strip())
    return "\n".join([t for t in chunks if t]).strip()

def gemini_extract_images(data: dict) -> List[tuple[str, str]]:
    images: List[tuple[str, str]] = []
    for cand in data.get("candidates", []) or []:
        for part in cand.get("content", {}).get("parts", []) or []:
            inline = part.get("inline_data") or part.get("inlineData")
            if inline and inline.get("data"):
                images.append((inline.get("mime_type") or inline.get("mimeType") or "image/png", inline["data"]))
    return images

