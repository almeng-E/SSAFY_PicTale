from __future__ import annotations
from fastapi import HTTPException
from sqlalchemy.engine import Connection
from sqlalchemy import text
from typing import Any, Dict, List, Optional
from ._tx import tx_ctx

def fetch_scenario_bundle(session, scenario_id: int) -> Dict[str, Any]:
    meta = session.execute(text("""
        SELECT s.scenario_id, s.scenario_name, s.subject_id, s.user_id
          FROM scenarios s
         WHERE s.scenario_id = :sid
    """), {"sid": scenario_id}).mappings().first()
    if not meta:
        raise HTTPException(status_code=404, detail="Scenario not found")

    session.execute(text("SET SESSION group_concat_max_len = 1000000"))

    rows = session.execute(text("""
        SELECT sc.scene_id, sc.scene_seq, p.place_name, tz.timezone_name,
               COALESCE(GROUP_CONCAT(w.word ORDER BY se.sentence_seq, e.word_seq SEPARATOR ' '), '') AS scene_text
          FROM scenes sc
          JOIN places p      ON p.place_id = sc.place_id
          JOIN timezones tz  ON tz.timezone_id = sc.timezone_id
          LEFT JOIN sentences se   ON se.scene_id = sc.scene_id
          LEFT JOIN elements e     ON e.sentence_id = se.sentence_id
          LEFT JOIN word_images wi ON wi.word_img_id = e.word_img_id
          LEFT JOIN words w        ON w.word_id = wi.word_id
         WHERE sc.scenario_id = :sid
         GROUP BY sc.scene_id, sc.scene_seq, p.place_name, tz.timezone_name
         ORDER BY sc.scene_seq ASC
    """), {"sid": scenario_id}).mappings().all()

    scenes: List[Dict[str, Any]] = [{
        "scene_id": r["scene_id"],
        "scene_seq": int(r["scene_seq"]),
        "place": r["place_name"],
        "timezone": r["timezone_name"],
        "text": (r["scene_text"] or "").strip()
    } for r in rows]

    return {"meta": dict(meta), "scenes": scenes}

def insert_tale_and_pages(session, scenario_id: int, subject_id: int, user_id: int,
                          title_ko: str | None, summary_ko: str | None,
                          cover_relpath: str | None, pages: List[Dict[str, Any]]) -> int:
    reaction_img = "/images/reactions/default.png"
    result = session.execute(text("""
        INSERT INTO tales (scenario_id, tale_title, tale_cover, publish, tale_summary, tale_date,
                           subject_id, user_id, reaction_img, tale_state)
        VALUES (:scenario_id, :tale_title, :tale_cover, 1, :tale_summary, NOW(),
                :subject_id, :user_id, :reaction_img, 0)
    """), {
        "scenario_id": scenario_id,
        "tale_title": (title_ko or "제목 미정")[:50],
        "tale_cover": (cover_relpath[:255] if cover_relpath else None),
        "tale_summary": summary_ko or "",
        "subject_id": subject_id,
        "user_id": user_id,
        "reaction_img": reaction_img
    })
    session.flush()
    tale_id = result.lastrowid or session.execute(text("SELECT LAST_INSERT_ID() AS id")).scalar()

    for p in pages:
        session.execute(text("""
            INSERT INTO tale_pages (scene_seq, tale_id, scene_artwork, scene_text)
            VALUES (:scene_seq, :tale_id, :art, :txt)
        """), {
            "scene_seq": int(p["scene_seq"]),
            "tale_id": tale_id,
            "art": (p["artwork_path"] or "")[:255],
            "txt": p.get("text", "")
        })
    session.commit()
    return tale_id



def fetch_protagonist_words_for_scenario(session, scenario_id: int) -> list[tuple[str, int]]:
    """
    시나리오에서 word_group_id=1(주인공/인물 카테고리)의 단어들을 빈도순으로 뽑는다.
    return: [(word, count), ...] (count 내림차순)
    """
    rows = session.execute(text("""
        SELECT w.word AS word, COUNT(*) AS cnt
        FROM scenes sc
        JOIN sentences se ON se.scene_id = sc.scene_id
        JOIN elements e   ON e.sentence_id = se.sentence_id
        JOIN word_images wi ON wi.word_img_id = e.word_img_id
        JOIN words w ON w.word_id = wi.word_id
        WHERE sc.scenario_id = :sid
          AND w.word_group_id = 1
        GROUP BY w.word
        ORDER BY cnt DESC, w.word ASC
        LIMIT 10
    """), {"sid": scenario_id}).mappings().all()
    return [(r["word"], int(r["cnt"])) for r in rows]


def fetch_captions_for_protagonist_words(session, scenario_id: int) -> list[str]:
    """
    시나리오 내 elements에 실제로 배치된 주인공(word_group_id=1)의 word_image들만 대상으로
    word_images.word_img_caption 을 수집.
    """
    rows = session.execute(text("""
        SELECT DISTINCT wi.word_img_caption AS cap
        FROM scenes sc
        JOIN sentences se      ON se.scene_id = sc.scene_id
        JOIN elements e        ON e.sentence_id = se.sentence_id
        JOIN word_images wi    ON wi.word_img_id = e.word_img_id
        JOIN words w           ON w.word_id = wi.word_id
        WHERE sc.scenario_id = :sid
          AND w.word_group_id = 1
          AND wi.word_img_caption IS NOT NULL
          AND wi.word_img_caption <> ''
    """), {"sid": scenario_id}).scalars().all()

    return [c.strip() for c in rows if c and c.strip()]

def get_tale_row(db: Connection, tale_id: int) -> Optional[Dict[str, Any]]:
    row = db.execute(
        text("""
            SELECT tale_id, scenario_id, tale_title, tale_summary, tale_cover, subject_id, user_id
            FROM tales
            WHERE tale_id = :tale_id
        """),
        {"tale_id": tale_id},
    ).mappings().first()
    return dict(row) if row else None


def update_tale_meta(
    db,  # Session 또는 Connection 모두 허용
    *,
    tale_id: int,
    title: str,
    summary: str,
    cover_url: str,
) -> None:
    with tx_ctx(db):
        db.execute(
            text("""
                UPDATE tales
                   SET tale_title  = :title,
                       tale_summary = :summary,
                       tale_cover   = :cover,
                        tale_state = 1
                 WHERE tale_id     = :tale_id
            """),
            {"title": title, "summary": summary, "cover": cover_url, "tale_id": tale_id},
        )
    # 커밋은:
    # - 세션 DI가 관리 중이면 라우터 스코프에서 처리됨
    # - 개별 Connection으로 썼으면 위의 begin() 컨텍스트 종료 시 커밋됨


def upsert_tale_pages(db, tale_id: int, pages: List[Dict[str, Any]]) -> None:
    with tx_ctx(db):
        db.execute(text("DELETE FROM tale_pages WHERE tale_id = :tale_id"), {"tale_id": tale_id})
        if not pages:
            return

        normalized = []
        for p in pages:
            scene_art = p.get("scene_artwork", p.get("artwork_path", "")) or ""
            scene_txt = p.get("scene_text", p.get("text", "")) or ""
            normalized.append({
                "scene_seq": int(p["scene_seq"]),
                "tale_id": tale_id,
                "scene_artwork": scene_art[:255],
                "scene_text": scene_txt,
            })

        db.execute(
            text("""
                INSERT INTO tale_pages (scene_seq, tale_id, scene_artwork, scene_text)
                VALUES (:scene_seq, :tale_id, :scene_artwork, :scene_text)
            """),
            normalized,  # executemany
        )