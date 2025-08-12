# app/routers/picturebook.py
from __future__ import annotations
from ..repositories.tales import (
    fetch_scenario_bundle,
    insert_tale_and_pages,
    fetch_protagonist_words_for_scenario,     # ← 추가
    fetch_captions_for_protagonist_words,     # ← 추가
)
from ..services.characters import make_protagonist_hint_en  # ← 추가
from ..services.texts import generate_plan_with_prompts     # ← 이미 사용 중이라면 OK

import os
import uuid
import asyncio
from typing import List, Dict, Any, Optional

from fastapi import APIRouter, Depends, Query

from ..db import get_db
from ..config import settings
from ..utils.files import ensure_dir
from ..repositories.tales import fetch_scenario_bundle, insert_tale_and_pages
from ..services.texts import generate_plan_with_prompts
from ..services.texts import (
    generate_summary_and_pages_en,
    gen_korean_narration_only,
)
from ..services.images import (
    gen_illustration_image_only,
    gen_cover_image_only,
)
from ..services.backgrounds import load_background_part

router = APIRouter()

# 병렬 생성 동시성(필요시 조절)
PAGE_CONCURRENCY = 4


@router.post("/scenarios/{scenario_id}/generate-picturebook")
async def generate_picturebook(
    scenario_id: int,
    style: str = Query(
        default="pastel_painting",
        description="technical_pencil|charcoal|color_pencil|pastel_painting|digital_art|art_deco_poster|watercolor_gouache",
    ),
    db=Depends(get_db),
):
    # 1) 시나리오 번들 로드
    bundle = fetch_scenario_bundle(db, scenario_id)
    scene_meta = {
        s["scene_seq"]: {"place": s["place"], "timezone": s["timezone"]}
        for s in bundle["scenes"]
    }
    subject_id = int(bundle["meta"]["subject_id"])
    user_id = int(bundle["meta"]["user_id"])
    scenario_name = bundle["meta"].get("scenario_name")

    # 주인공 후보(빈도순) 뽑기
    cand_words = fetch_protagonist_words_for_scenario(db, scenario_id)
    top_word = cand_words[0][0] if cand_words else None

    # 캡션 모으기
    protagonist_captions_list = fetch_captions_for_protagonist_words(db, scenario_id)
    if not protagonist_captions_list:
        protagonist_captions_list = None

    # 한글 주인공 단어 → 영문 힌트 문장
    protagonist_hint_en = make_protagonist_hint_en(top_word)

    # 2) 책 기획(요약 + 장면 + 이미지프롬프트 + 캐릭터브리프) 생성
    plan = await generate_plan_with_prompts(
        bundle,
        protagonist_hint_en=protagonist_hint_en,  # 없으면 None
        protagonist_captions=protagonist_captions_list,  # 없으면 None
    )
    title_ko = plan["title_ko"]
    summary_ko = plan["summary_ko"]
    character_brief_en = plan.get("character_brief_en")  # ← 이미지 단계로 전달
    pages_plan = plan["pages"]

    # 3) 파일 베이스 디렉토리
    tale_uuid = str(uuid.uuid4())
    base_dir = os.path.join(settings.IMAGE_SAVE_DIR, "tales", tale_uuid)
    ensure_dir(base_dir)

    # 3-0) 표지 생성 (첫 장면 메타/텍스트 힌트 사용)
    cover_path = os.path.join(base_dir, "cover.png")
    cover_url = f"/illustrations/tales/{tale_uuid}/cover.png"

    if pages_plan:
        first_seq = int(pages_plan[0].get("scene_seq") or 1)
        first_meta = scene_meta.get(first_seq)
        cover_bg_part = None
        if first_meta:
            cover_bg_part, _ = load_background_part(
                first_meta["place"], first_meta["timezone"]
            )
            if not cover_bg_part:
                print(
                    f"[COVER][WARN] No bg for place={first_meta['place']} tz={first_meta['timezone']}"
                )
        else:
            print("[COVER][WARN] No first scene meta.")

        # 커버용 힌트 텍스트(우선순위: image_prompt_en > scene_plot_en > text_en)
        first_page = pages_plan[0]
        cover_hint = (
            first_page.get("image_prompt_en")
            or first_page.get("scene_plot_en")
            or first_page.get("text_en")
            or ""
        )

        await gen_cover_image_only(
            title_ko=title_ko,
            summary_ko=summary_ko,
            first_scene_text_en=cover_hint,
            style_key=style,
            out_path=cover_path,
            background_part=cover_bg_part,
            character_brief_en=character_brief_en,
        )
    else:
        # 페이지가 없어도 빈 커버 시도
        await gen_cover_image_only(
            title_ko=title_ko,
            summary_ko=summary_ko,
            first_scene_text_en=None,
            style_key=style,
            out_path=cover_path,
            background_part=None,
            character_brief_en=character_brief_en,
        )

    # 3-1) 각 페이지 생성 (병렬)
    sem = asyncio.Semaphore(PAGE_CONCURRENCY)
    out_pages: List[Dict[str, Any]] = []

    async def process_page(page_item: Dict[str, Any]) -> Dict[str, Any]:
        """한 페이지(텍스트+이미지) 생성"""
        async with sem:
            seq = int(page_item.get("scene_seq") or 0)
            # 텍스트 모델 산출물 폴백 순서
            scene_plot_en = (
                page_item.get("scene_plot_en")
                or page_item.get("text_en")
                or ""
            )
            image_prompt_en = (
                page_item.get("image_prompt_en")
                or scene_plot_en
            )

            meta = scene_meta.get(seq)
            bg_part = None
            if meta:
                bg_part, bg_path = load_background_part(
                    meta["place"], meta["timezone"]
                )
                if not bg_part:
                    print(
                        f"[PAGE][WARN] seq={seq} bg missing for place={meta['place']} tz={meta['timezone']}"
                    )
                else:
                    print(f"[PAGE][OK]   seq={seq} bg={bg_path}")
            else:
                print(f"[PAGE][WARN] seq={seq} no scene_meta")

            # 내레이션(KO)
            bg_hint = (
                f"장소: {meta['place']}, 시간대: {meta['timezone']}"
                if meta
                else None
            )
            ko_text = await gen_korean_narration_only(scene_plot_en, bg_hint)

            # 이미지
            page_path = os.path.join(base_dir, f"page_{seq}.png")
            ok = await gen_illustration_image_only(
                scene_text_en=scene_plot_en,
                style_key=style,
                out_path=page_path,
                background_part=bg_part,
                prompt_en_override=image_prompt_en,   # ← 텍스트모델 프롬프트가 있으면 사용
                character_brief_en=character_brief_en,  # ← 주인공 일관성 유지
            )
            if not ok:
                print(f"[PAGE][WARN] seq={seq} image generation failed.")

            art_url = f"/illustrations/tales/{tale_uuid}/page_{seq}.png"
            return {"scene_seq": seq, "text": ko_text, "artwork_path": art_url}

    # gather
    page_results = await asyncio.gather(*(process_page(p) for p in pages_plan))
    # 장면 순서 정렬
    out_pages = sorted(page_results, key=lambda x: x["scene_seq"])

    # 4) DB 저장
    tale_id = insert_tale_and_pages(
        db,
        scenario_id,
        subject_id,
        user_id,
        title_ko,
        summary_ko,
        cover_url,
        out_pages,
    )

    return {
        "tale_id": tale_id,
        "title": title_ko,
        "summary": summary_ko,
        "cover": cover_url,
        "pages": out_pages,
    }
