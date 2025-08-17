# app/routers/debug_tales.py
from __future__ import annotations

from typing import Any, Dict, List, Optional

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from pymysql import IntegrityError
from sqlalchemy import text
from sqlalchemy.orm import Session

from ..db import get_db

# 기존 레포 함수 재사용
from ..repositories.tales import (
    fetch_scenario_bundle,
    insert_tale_and_pages,
    get_tale_row,
    update_tale_meta,
    upsert_tale_pages,
)

router = APIRouter(prefix="/debug", tags=["Debug / Tale Roundtrip"])


# -------------------------
# Pydantic request schemas
# -------------------------
class PageIn(BaseModel):
    scene_seq: int = Field(..., ge=1, description="페이지 순서 (1부터)")
    scene_artwork: Optional[str] = Field(None, description="저장할 이미지 경로(상대경로)")
    scene_text: Optional[str] = Field(None, description="페이지의 한국어 텍스트")

class RoundtripCreateReq(BaseModel):
    scenario_id: int
    subject_id: int
    user_id: int
    title: Optional[str] = "테스트 제목"
    summary: Optional[str] = "테스트 요약"
    cover_relpath: Optional[str] = "/covers/debug-test.png"
    pages: Optional[List[PageIn]] = None  # 미지정 시 기본 3장 자동 생성

class UpdateMetaReq(BaseModel):
    title: str
    summary: str
    cover_url: str

class UpsertPagesReq(BaseModel):
    pages: List[PageIn]


# -------------------------
# 0) DB 접속/권한 확인
# -------------------------
@router.get("/ping")
def ping(db: Session = Depends(get_db)) -> Dict[str, Any]:
    """DB 연결/권한 기본 체크 (SELECT 1, tales/tale_pages 접근성)"""
    one = db.execute(text("SELECT 1")).scalar()
    _ = db.execute(text("SHOW TABLES")).fetchall()  # 권한/스키마 확인 용
    return {"ok": True, "db": one == 1}


# -------------------------
# 1) 시나리오 번들 읽기 검증
# -------------------------
@router.get("/scenarios/{scenario_id}/bundle")
def read_scenario_bundle(scenario_id: int, db: Session = Depends(get_db)) -> Dict[str, Any]:
    """scenarios -> scenes -> sentences/elements 조인 조회가 정상 동작하는지 확인"""
    bundle = fetch_scenario_bundle(db, scenario_id)
    return {"ok": True, "bundle": bundle}


# -------------------------
# 2) Tale 생성 → 즉시 조회 (라운드트립)
# -------------------------
def _exists(db, table: str, pk: str, v: int) -> bool:
    return bool(db.execute(text(f"SELECT 1 FROM {table} WHERE {pk}=:v LIMIT 1"), {"v": v}).scalar())

@router.post("/tales/roundtrip")
def create_and_fetch_roundtrip(payload: RoundtripCreateReq, db: Session = Depends(get_db)) -> Dict[str, Any]:
    """
    1) FK 유효성 검사 (scenario/subject/user)
    2) subject_id, user_id 미지정 또는 0/음수면 scenario에서 자동 채우기
    3) tales + tale_pages INSERT 후 즉시 SELECT 검증
    """
    # 1) 시나리오 존재 확인
    sid = payload.scenario_id
    if sid is None or sid <= 0 or not _exists(db, "scenarios", "scenario_id", sid):
        raise HTTPException(status_code=400, detail=f"Invalid scenario_id={sid}. scenarios에 존재하지 않습니다.")

    # 2) subject_id/user_id 자동 보정 (미지정/0이면 해당 시나리오 메타에서 가져옴)
    row = db.execute(
        text("SELECT subject_id, user_id FROM scenarios WHERE scenario_id=:sid"),
        {"sid": sid},
    ).mappings().first()
    if not row:
        raise HTTPException(status_code=400, detail=f"Scenario meta not found for scenario_id={sid}")

    subject_id = payload.subject_id if (payload.subject_id and payload.subject_id > 0) else int(row["subject_id"])
    user_id    = payload.user_id    if (payload.user_id and payload.user_id > 0)    else int(row["user_id"])

    # 3) subject/users FK 존재 확인
    if not _exists(db, "subjects", "subject_id", subject_id):
        raise HTTPException(status_code=400, detail=f"Invalid subject_id={subject_id}. subjects에 존재하지 않습니다.")
    if not _exists(db, "users", "user_id", user_id):
        raise HTTPException(status_code=400, detail=f"Invalid user_id={user_id}. users에 존재하지 않습니다.")

    # pages 미지정 시 더미 생성
    pages = payload.pages or [
        PageIn(scene_seq=1, scene_artwork="/illustrations/debug_1.png", scene_text="첫 장 테스트 텍스트"),
        PageIn(scene_seq=2, scene_artwork="/illustrations/debug_2.png", scene_text="둘째 장 테스트 텍스트"),
        PageIn(scene_seq=3, scene_artwork="/illustrations/debug_3.png", scene_text="셋째 장 테스트 텍스트"),
    ]
    page_dicts = [p.model_dump() for p in pages]

    try:
        new_tale_id = insert_tale_and_pages(
            session=db,
            scenario_id=sid,
            subject_id=subject_id,
            user_id=user_id,
            title_ko=payload.title,
            summary_ko=payload.summary,
            cover_relpath=payload.cover_relpath,
            pages=page_dicts,
        )
    except IntegrityError as e:
        # FK 등 제약 예외를 사용자 친화적으로 반환
        db.rollback()
        raise HTTPException(status_code=400, detail=f"INSERT tales 실패(FK 제약 위반 가능): {str(e.orig)}")

    tale = get_tale_row(db.connection(), new_tale_id)
    if not tale:
        raise HTTPException(status_code=500, detail="Tale inserted but not found on fetch")

    pages_rows = db.execute(
        text("""
            SELECT scene_seq, scene_artwork, scene_text
              FROM tale_pages
             WHERE tale_id = :tid
             ORDER BY scene_seq
        """),
        {"tid": new_tale_id},
    ).mappings().all()

    return {"ok": True, "tale": tale, "pages": [dict(r) for r in pages_rows]}

# -------------------------
# 3) Tale 메타 업데이트 검증
# -------------------------

# app/routers/debug_tales.py (일부)
@router.post("/tales/{tale_id}/meta")
def debug_update_meta(tale_id: int, payload: UpdateMetaReq, db: Session = Depends(get_db)):
    # ❌ 이전: update_tale_meta(db.connection(), ...)
    # ✅ 수정: Session 자체를 넘김
    update_tale_meta(
        db=db,
        tale_id=tale_id,
        title=payload.title,
        summary=payload.summary,
        cover_url=payload.cover_url,
    )

    # 조회도 Session 그대로 사용
    tale = db.execute(
        text("""
            SELECT tale_id, scenario_id, tale_title, tale_summary, tale_cover, subject_id, user_id
              FROM tales
             WHERE tale_id = :tid
        """),
        {"tid": tale_id},
    ).mappings().first()

    if not tale:
        raise HTTPException(status_code=404, detail="Tale not found after update")

    return {"ok": True, "tale": dict(tale)}

# -------------------------
# 4) Tale 페이지 전량 교체(upsert) 검증
# -------------------------
# app/routers/debug_tales.py (PUT 응답에 실제 영향 건수 포함)
@router.put("/tales/{tale_id}/pages")
def debug_upsert_pages(tale_id: int, payload: UpsertPagesReq, db: Session = Depends(get_db)):
    stats = upsert_tale_pages(db, tale_id, [p.model_dump() for p in payload.pages])

    # 커밋 후 새 커넥션으로 강제 재조회
    with db.get_bind().connect() as conn:
        rows = conn.execute(
            text("""
                SELECT scene_seq, scene_artwork, scene_text
                  FROM tale_pages
                 WHERE tale_id = :tid
                 ORDER BY scene_seq
            """),
            {"tid": tale_id},
        ).mappings().all()

    return {"ok": True, "stats": stats, "count": len(rows), "pages": [dict(r) for r in rows]}


# -------------------------
# 5) Tale + 페이지 조회 (확인용)
# -------------------------
@router.get("/tales/{tale_id}")
def debug_get_tale(tale_id: int, db: Session = Depends(get_db)) -> Dict[str, Any]:
    tale = get_tale_row(db.connection(), tale_id)
    if not tale:
        raise HTTPException(status_code=404, detail="Tale not found")

    pages = db.execute(
        text("""
            SELECT scene_seq, scene_artwork, scene_text
              FROM tale_pages
             WHERE tale_id = :tid
             ORDER BY scene_seq
        """),
        {"tid": tale_id},
    ).mappings().all()

    return {"ok": True, "tale": tale, "pages": [dict(r) for r in pages]}


