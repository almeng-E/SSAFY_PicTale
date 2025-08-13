# app/routers/talegenerate.py
from __future__ import annotations

import os
import uuid
import asyncio
from typing import Any, Dict, List, Optional

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field

from ..db import get_db
from ..config import settings
from ..utils.files import ensure_dir

# repositories
from ..repositories.tales import (
    fetch_scenario_bundle,
    fetch_protagonist_words_for_scenario,
    fetch_captions_for_protagonist_words,
    get_tale_row,
    update_tale_meta,
    upsert_tale_pages,
)

# services
from ..services.characters import make_protagonist_hint_en
from ..services.texts import generate_plan_with_prompts, gen_korean_narration_only
from ..services.images import gen_illustration_image_only, gen_cover_image_only
from ..services.backgrounds import load_background_part

import logging
logger = logging.getLogger(__name__)

router = APIRouter()
PAGE_CONCURRENCY = 4

class TaleGenerateRequest(BaseModel):
    tale_id: int = Field(..., description="기존 tales.tale_id")
    scenario_id: Optional[int] = Field(
        None,
        description="명시 시 우선 사용, 없으면 tales.scenario_id 사용",
    )
    user_email: Optional[str] = Field(None, description="추적/로그용(선택)")


@router.post("/tales/generate")
async def generate_picturebook_for_tale(payload: TaleGenerateRequest, db=Depends(get_db)):
    """
    전달받은 tale_id에 대해
    1) 시나리오 번들을 읽고
    2) 기획(제목/요약/페이지 프롬프트) 생성
    3) 표지/페이지 이미지 및 한글 내레이션 생성
    4) tales 메타 업데이트 + tale_pages 전량 교체 저장
    """

    # --- 0) tale 존재 확인 및 기본 메타 확보
    tale = get_tale_row(db, payload.tale_id)
    if not tale:
        raise HTTPException(status_code=404, detail=f"tale_id={payload.tale_id} not found")

    scenario_id = payload.scenario_id or int(tale["scenario_id"])

    # --- 1) 시나리오 번들 로드
    bundle = fetch_scenario_bundle(db, scenario_id)
    if not bundle:
        raise HTTPException(status_code=404, detail=f"scenario_id={scenario_id} not found")

    scene_meta = {
        s["scene_seq"]: {"place": s["place"], "timezone": s["timezone"]}
        for s in bundle["scenes"]
    }
    # subject_id = int(bundle["meta"]["subject_id"])  # 필요시 사용
    # user_id = int(bundle["meta"]["user_id"])

    # --- 2) 주인공 후보/캡션 수집 + 기획 생성
    cand_words = fetch_protagonist_words_for_scenario(db, scenario_id)
    top_word = cand_words[0][0] if (cand_words and cand_words[0]) else None

    protagonist_captions_list = fetch_captions_for_protagonist_words(db, scenario_id) or None
    protagonist_hint_en = make_protagonist_hint_en(top_word)

    plan = await generate_plan_with_prompts(
        bundle,
        protagonist_hint_en=protagonist_hint_en,
        protagonist_captions=protagonist_captions_list,
    )
    if not plan or "pages" not in plan:
        raise HTTPException(status_code=500, detail="Failed to generate plan")

    title_ko: str = plan.get("title_ko") or "제목 미정"
    summary_ko: str = plan.get("summary_ko") or ""
    character_brief_en: Optional[str] = plan.get("character_brief_en")
    pages_plan: List[Dict[str, Any]] = plan.get("pages") or []

    # --- 3) 파일 저장 경로 구성 (tale_id 기반 버저닝)
    tale_dir = f"tale_{payload.tale_id}_{uuid.uuid4().hex[:8]}"
    base_dir = os.path.join(settings.IMAGE_SAVE_DIR, "tales", tale_dir)
    ensure_dir(base_dir)

    # 3-0) 표지 생성
    cover_path = os.path.join(base_dir, "cover.png")
    # 절대 URL 권장: IMAGE_BASE_URL 사용 (없다면 기존 경로 유지)
    base_url = getattr(settings, "IMAGE_BASE_URL", "").rstrip("/")
    cover_url = (
        f"{base_url}/tales/{tale_dir}/cover.png" if base_url
        else f"/illustrations/tales/{tale_dir}/cover.png"
    )

    cover_hint = ""
    if pages_plan:
        first = pages_plan[0]
        cover_hint = (
            first.get("image_prompt_en")
            or first.get("prompt_en")
            or first.get("scene_plot_en")
            or first.get("text_en")
            or first.get("plot_en")
            or ""
        )
        first_seq = int(first.get("scene_seq") or 1)
        first_meta = scene_meta.get(first_seq)
        if first_meta:
            bg_part, _ = load_background_part(first_meta["place"], first_meta["timezone"])
            if not bg_part:
                logger.warning("[COVER] No bg for place=%s tz=%s", first_meta["place"], first_meta["timezone"])
        else:
            logger.warning("[COVER] No first scene meta.")
    try:
        ok_cover = await gen_cover_image_only(
            title_ko=title_ko,
            summary_ko=summary_ko,
            first_scene_text_en=cover_hint or None,
            style_key="pastel_painting",
            out_path=cover_path,
            character_brief_en=character_brief_en,
        )
        if ok_cover is False:
            logger.warning("[COVER] image generation failed, setting cover_url=None")
            cover_url = None
    except Exception as e:
        logger.exception("[COVER] image generation error: %s", e)
        cover_url = None

    # 3-1) 페이지 생성 (동시 처리)
    sem = asyncio.Semaphore(PAGE_CONCURRENCY)

    async def process_page(page_item: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        async with sem:
            try:
                seq = int(page_item.get("scene_seq") or 0)
                scene_plot_en = (
                    page_item.get("scene_plot_en")
                    or page_item.get("plot_en")
                    or page_item.get("text_en")
                    or ""
                )
                image_prompt_en = (
                    page_item.get("image_prompt_en")
                    or page_item.get("prompt_en")
                    or scene_plot_en
                )

                meta = scene_meta.get(seq)
                if meta:
                    bg_part, bg_path = load_background_part(meta["place"], meta["timezone"])
                    if not bg_part:
                        logger.warning("[PAGE] seq=%s bg missing (place=%s tz=%s)", seq, meta["place"], meta["timezone"])
                    else:
                        logger.info("[PAGE] seq=%s bg=%s", seq, bg_path)
                else:
                    logger.warning("[PAGE] seq=%s no scene_meta", seq)

                # 한글 내레이션 생성
                bg_hint = f"장소: {meta['place']}, 시간대: {meta['timezone']}" if meta else None
                ko_text = await gen_korean_narration_only(scene_plot_en, bg_hint)

                # 삽화 생성
                page_path = os.path.join(base_dir, f"page_{seq}.png")
                ok = await gen_illustration_image_only(
                    scene_text_en=scene_plot_en,
                    style_key="pastel_painting",
                    out_path=page_path,
                    prompt_en_override=image_prompt_en,
                    character_brief_en=character_brief_en,
                )
                if not ok:
                    logger.warning("[PAGE] seq=%s image generation failed.", seq)

                art_url = (
                    f"{base_url}/tales/{tale_dir}/page_{seq}.png" if base_url
                    else f"/illustrations/tales/{tale_dir}/page_{seq}.png"
                )
                return {"scene_seq": seq, "scene_text": ko_text, "scene_artwork": art_url}
            except Exception as e:
                logger.exception("[PAGE] seq=? error: %s", e)
                return None

    page_results = await asyncio.gather(
        *(process_page(p) for p in pages_plan),
        return_exceptions=False
    )
    out_pages = sorted([p for p in page_results if p], key=lambda x: x["scene_seq"])

    # --- 4) DB 저장: tales 메타 업데이트 + tale_pages 교체
    try:
        update_tale_meta(
            db,
            tale_id=payload.tale_id,
            title=title_ko,
            summary=summary_ko,
            cover_url=cover_url,
        )
        upsert_tale_pages(db, tale_id=payload.tale_id, pages=out_pages)

        # ✨ 이 한 줄이 핵심
        db.commit()

    except Exception as e:
        db.rollback()
        logger.exception("[DB] save failed: %s", e)
        raise HTTPException(status_code=500, detail="DB save failed")

    return {
        "tale_id": payload.tale_id,
        "scenario_id": scenario_id,
        "title": title_ko,
        "summary": summary_ko,
        "cover": cover_url,
        "pages": out_pages,
    }
