import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import styles from "../../styles/BookDetailPage.module.css";

import MyProfileBackGround from "../../assets/backgrounds/ui/MyProfileBackGround.png";

/* Icons */
import BtnBack from "../../assets/icons/Btn_Back.svg";
import BtnReport from "../../assets/icons/Btn_Report.svg";
import BtnMyRoom from "../../assets/icons/Btn_MyRoom.svg";
import BtnBookmark from "../../assets/icons/Btn_Bookmark.svg";
import BtnUnbookmark from "../../assets/icons/Btn_Unbookmark.svg";
import BtnComments from "../../assets/icons/Btn_Comments.svg";
import BtnShare from "../../assets/icons/Btn_Share.svg";
import BtnDownload from "../../assets/icons/Btn_Download.svg";
import BtnPrevious from "../../assets/icons/Btn_Previous.svg";
import BtnNext from "../../assets/icons/Btn_Next.svg";

type TalePage = {
  imageUrl?: string | null;
  text?: string | null;
};

type TaleDetail = {
  taleId: string | number;
  title: string;
  nickname?: string;
  summary?: string;        // taleSummary
  cover?: string | null;   // cover url
  totalPages: number;      // 전체 페이지 수 (0페이지 제외, 1부터 totalPages까지)
};

const STAGE_W = 1280;
const STAGE_H = 800;

const BookDetailPage: React.FC = () => {
  const { bookId = "1" } = useParams<{ bookId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const search = new URLSearchParams(location.search);
  const from =
    (location.state as any)?.from ||
    search.get("from") ||
    ""; // 'community' | 'myfeeds' | 'bookmarks' | ''

  // 스테이지 스케일
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const onResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setScale(Math.min(vw / STAGE_W, vh / STAGE_H));
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // 서버 데이터
  const [detail, setDetail] = useState<TaleDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  // 페이지 상태 (0부터 시작: 0=표지/요약, 1..N=본문)
  const [currentPage, setCurrentPage] = useState(0);
  const [pagesCache, setPagesCache] = useState<Record<number, TalePage>>({}); // sceneSeq → page

  // API base
  const API_BASE: string =
    (import.meta as any).env?.VITE_API_BASE_URL?.replace(/\/$/, "") || "";

  // 상세 정보 불러오기
  useEffect(() => {
    let live = true;
    (async () => {
      try {
        setLoading(true);
        setErr(null);
        const res = await fetch(`${API_BASE}/api/v1/tales/${bookId}`, {
          credentials: "include",
        });
        const raw = await res.json();

        const mapped: TaleDetail = {
          taleId: raw.taleId ?? raw.id ?? bookId,
          title: raw.title ?? raw.taleTitle ?? "제목 없음",
          nickname: raw.nickname ?? raw.author ?? undefined,
          summary: raw.taleSummary ?? raw.summary ?? "",
          cover: raw.cover ?? raw.coverImageUrl ?? null,
          totalPages:
            raw.totalPages ??
            raw.pageCount ??
            0, // 1부터 시작하는 본문 페이지 개수
        };

        if (!live) return;
        setDetail(mapped);
        setCurrentPage(0); // 항상 0페이지(표지)부터
      } catch (e) {
        if (!live) return;
        setErr("책 정보를 불러오지 못했어요.");
      } finally {
        if (!live) return;
        setLoading(false);
      }
    })();

    return () => {
      live = false;
    };
  }, [bookId]);

  // 특정 scene(page) 가져오기 (1..totalPages). 캐시 사용.
  const fetchScene = async (seq: number): Promise<TalePage | null> => {
    if (!detail) return null;
    if (pagesCache[seq]) return pagesCache[seq];

    try {
      const res = await fetch(
        `${API_BASE}/api/v1/tales/pages/${detail.taleId}/${seq}`,
        { credentials: "include" }
      );
      if (!res.ok) throw new Error("page fetch failed");
      const raw = await res.json(); // { sceneSeq, sceneArtwork, sceneText }

      const page: TalePage = {
        imageUrl:
          raw.sceneArtwork && raw.sceneArtwork.startsWith("/")
            ? `${API_BASE}${raw.sceneArtwork}`
            : raw.sceneArtwork ?? null,
        text: raw.sceneText ?? null,
      };

      setPagesCache((prev) => ({ ...prev, [seq]: page }));
      return page;
    } catch {
      return null;
    }
  };

  // currentPage가 바뀔 때 본문 페이지(>=1)면 미리 로드
  useEffect(() => {
    if (!detail) return;
    if (currentPage >= 1 && currentPage <= detail.totalPages) {
      void fetchScene(currentPage);
    }
  }, [currentPage, detail]);

  // 표시 데이터 계산
  const title = detail?.title ?? "제목 없음";
  const total = (detail?.totalPages ?? 0) + 1; // 0페이지(표지) 포함한 총 표시 페이지 수

  let imageUrl: string | undefined;
  let pageText: string = "";

  if (currentPage === 0) {
    imageUrl = detail?.cover ?? undefined;
    pageText = detail?.summary ?? "";
  } else if (detail) {
    const scene = pagesCache[currentPage];
    imageUrl = scene?.imageUrl ?? undefined;
    pageText = scene?.text ?? "";
  }

  // 네비
  const handleBack = () => {
    const map: Record<string, string> = {
      community: "/community/feeds",
      myfeeds: "/my/feeds",
      bookmarks: "/my/bookmarks",
    };
    if (from && map[from]) navigate(map[from]);
    else navigate(-1);
  };

  const [bookmarked, setBookmarked] = useState(false);

  const canPrev = currentPage > 0;
  const canNext = detail ? currentPage < detail.totalPages : false;

  const goPrev = () => canPrev && setCurrentPage((p) => p - 1);
  const goNext = () => {
    if (!detail) return;
    if (currentPage < detail.totalPages) setCurrentPage((p) => p + 1);
  };

  return (
    <>
      {/* 1280x800 스테이지를 화면 중앙에서 scale */}
      <div
        className={styles.bookDetailContainer}
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${scale})`,
          width: STAGE_W,
          height: STAGE_H,
          backgroundImage: `url(${MyProfileBackGround})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          zIndex: 1,
        }}
      >
        {/* 상단바 */}
        <div className={styles.topBar}>
          <button
            className={`${styles.topLeft} ${styles.iconBtn}`}
            aria-label="뒤로가기"
            onClick={handleBack}
          >
            <img src={BtnBack} alt="뒤로가기" width={82} height={112} />
          </button>

          <div className={styles.title}>{title}</div>

          <div className={styles.topRight}>
            <button
              className={styles.iconBtn}
              aria-label="신고하기"
              onClick={() => alert("신고하기 모달 연결 예정")}
            >
              <img src={BtnReport} alt="신고하기" width={82} height={112} />
            </button>
            <button
              className={styles.iconBtn}
              aria-label="마이룸"
              onClick={() => navigate("/my/room")}
            >
              <img src={BtnMyRoom} alt="마이룸" width={82} height={112} />
            </button>
          </div>
        </div>

        {/* 페이지 넘김 */}
        <button
          className={`${styles.pageNavLeft} ${styles.iconBtn}`}
          aria-label="이전 페이지"
          onClick={goPrev}
          disabled={!canPrev}
          style={{ opacity: canPrev ? 1 : 0.35, cursor: canPrev ? "pointer" : "default" }}
        >
          <img src={BtnPrevious} alt="이전 페이지" width={72} height={72} />
        </button>
        <button
          className={`${styles.pageNavRight} ${styles.iconBtn}`}
          aria-label="다음 페이지"
          onClick={goNext}
          disabled={!canNext}
          style={{ opacity: canNext ? 1 : 0.35, cursor: canNext ? "pointer" : "default" }}
        >
          <img src={BtnNext} alt="다음 페이지" width={72} height={72} />
        </button>

        {/* 왼쪽 페이지: 표지 or sceneArtwork */}
        {imageUrl && (
          <img className={styles.leftImage} src={imageUrl} alt="책 그림" draggable={false} />
        )}

        {/* 닉네임(있을 때만) */}
        {detail?.nickname && (
          <div className={styles.author}>{`${detail.nickname}\n이야기 친구`}</div>
        )}

        {/* 오른쪽 페이지: 텍스트 */}
        <div className={styles.story}>
          {loading && !detail ? "불러오는 중..." : pageText}
        </div>

        {/* 페이지 번호: 현재/전체  (0페이지가 표지이므로 0부터 표시) */}
        <div className={styles.pager}>
          {`${currentPage}/${total - 1}`} 
          {/* 1부터 표기하고 싶다면 위 줄을 `${currentPage + 1}/${total}` 로 바꾸세요 */}
        </div>

        {/* 하단 액션 */}
        <div className={styles.bottomLeft}>
          <button
            className={styles.iconBtn}
            aria-label="책갈피"
            onClick={() => setBookmarked((v) => !v)}
          >
            <img
              src={bookmarked ? BtnUnbookmark : BtnBookmark}
              alt="책갈피"
              width={82}
              height={82}
            />
          </button>
          <button className={styles.iconBtn} aria-label="칭찬하기" onClick={() => {}}>
            <img src={BtnComments} alt="칭찬하기" width={82} height={82} />
          </button>
        </div>

        <div className={styles.bottomRight}>
          <button
            className={styles.iconBtn}
            aria-label="공유하기"
            onClick={async () => {
              const shareData = { title, text: pageText, url: window.location.href };
              try {
                if ((navigator as any).share) await (navigator as any).share(shareData);
              } catch {}
            }}
          >
            <img src={BtnShare} alt="공유하기" width={82} height={82} />
          </button>
          <button className={styles.iconBtn} aria-label="저장하기" onClick={() => {}}>
            <img src={BtnDownload} alt="저장하기" width={82} height={82} />
          </button>
        </div>
      </div>
    </>
  );
};

export default BookDetailPage;
