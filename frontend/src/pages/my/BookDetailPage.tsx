// src/pages/my/BookDetailPage.tsx
import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import styles from "../../styles/BookDetailPage.module.css";

import MyProfileBackGround from "../../assets/backgrounds/ui/MyProfileBackGround.png";

/* 공통 아이콘 */
import BtnBack from "../../assets/icons/Btn_Back.svg";
import BtnMyRoom from "../../assets/icons/Btn_MyRoom.svg";
import BtnComments from "../../assets/icons/Btn_Comments.svg";
import BtnShare from "../../assets/icons/Btn_Share.svg";
import BtnDownload from "../../assets/icons/Btn_Download.svg";
import BtnPrevious from "../../assets/icons/Btn_Previous.svg";
import BtnNext from "../../assets/icons/Btn_Next.svg";

/* variant별 아이콘 */
import BtnReport from "../../assets/icons/Btn_Report.svg";
import BtnBookmark from "../../assets/icons/Btn_Bookmark.svg";
import BtnUnbookmark from "../../assets/icons/Btn_Unbookmark.svg";
import BtnDelete from "../../assets/icons/Btn_Delete.svg";
import BtnRemake from "../../assets/icons/Btn_Remake.svg";
/* 같이보기/혼자보기 */
import BtnPublic from "../../assets/icons/Btn_Public.svg";
import BtnPrivate from "../../assets/icons/Btn_Private.svg";

/* 모달 */
import ConfirmDeleteModal from "../../components/modals/ConfirmDeleteModal";
import DoneDeleteModal from "../../components/modals/DoneDeleteModal";
import CommentsModal from "../../components/modals/CommentsModal";

type TalePage = { imageUrl?: string | null; text?: string | null };
type TaleDetail = {
  taleId: string | number;
  title: string;
  nickname?: string;
  summary?: string;
  cover?: string | null;
  totalPages: number; // 본문 페이지 수(1..N). 0은 표지
  stickerBoardUrl?: string; // 칭찬 스티커판 이미지 URL
};

type Variant = "community" | "myfeeds" | "bookmarks";

const STAGE_W = 1280;
const STAGE_H = 800;

const BookDetailPage: React.FC = () => {
  const params = useParams<{ bookId?: string }>();
  const location = useLocation();
  const state = (location.state as any) || {};
  const navigate = useNavigate();
  const qs = new URLSearchParams(location.search);

  /** ---- id/from 해석 ---- */
  const resolvedBookId =
    params.bookId ??
    state.bookId ??
    state.taleId ??
    state.id ??
    qs.get("bookId") ??
    qs.get("id") ??
    undefined;

  const rawFrom =
    state.from ??
    qs.get("from") ??
    (window.history?.state && (window.history.state as any).usr?.from) ??
    "";

  const variant: Variant = useMemo(() => {
    const v = String(rawFrom).toLowerCase();
    if (v.includes("my") && v.includes("feeds")) return "myfeeds";
    if (v.includes("bookmark")) return "bookmarks";
    if (v.includes("community")) return "community";
    return "community";
  }, [rawFrom]);

  /** ---- 스테이지 스케일 ---- */
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const onResize = () =>
      setScale(Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H));
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  /** ---- 서버 데이터 ---- */
  const [detail, setDetail] = useState<TaleDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [pagesCache, setPagesCache] = useState<Record<number, TalePage>>({});
  const [currentPage, setCurrentPage] = useState(0); // 0=표지, 1..N=본문

  const API_BASE: string =
    (import.meta as any).env?.VITE_API_BASE_URL?.replace(/\/$/, "") || "";

  useEffect(() => {
    if (!resolvedBookId) return; // id 없으면 호출 안 함
    let live = true;
    (async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_BASE}/api/v1/tales/${resolvedBookId}`, {
          credentials: "include",
        });
        const raw = await res.json();
        const mapped: TaleDetail = {
          taleId: raw.taleId ?? raw.id ?? resolvedBookId,
          title: raw.title ?? raw.taleTitle ?? "제목 없음",
          nickname: raw.nickname ?? raw.author ?? undefined,
          summary: raw.taleSummary ?? raw.summary ?? "",
          cover: raw.cover ?? raw.coverImageUrl ?? null,
          totalPages: raw.totalPages ?? raw.pageCount ?? 0,
          stickerBoardUrl: raw.stickerBoardUrl ?? null, // 스티커판 URL
        };
        if (!live) return;
        setDetail(mapped);
        setCurrentPage(0);
      } catch {
        if (!live) return;
        setDetail({
          taleId: resolvedBookId ?? "1",
          title: "보물 찾기",
          summary: "부자가 되고싶어 보물을 찾아 떠났어요!",
          cover:
            "https://images.unsplash.com/photo-1526312426976-593c128eea49?q=80&w=1200&auto=format&fit=crop",
          totalPages: 7,
          stickerBoardUrl: null, // 기본값
        });
        setCurrentPage(0);
      } finally {
        if (!live) return;
        setLoading(false);
      }
    })();
    return () => {
      live = false;
    };
  }, [resolvedBookId]);

  const fetchScene = async (seq: number): Promise<TalePage | null> => {
    if (!detail) return null;
    if (pagesCache[seq]) return pagesCache[seq];
    try {
      const res = await fetch(`${API_BASE}/api/v1/tales/pages/${detail.taleId}/${seq}`, {
        credentials: "include",
      });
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

  useEffect(() => {
    if (!detail) return;
    if (currentPage >= 1 && currentPage <= detail.totalPages) {
      void fetchScene(currentPage);
    }
  }, [currentPage, detail]);

  /** ---- 표시 데이터 ---- */
  const title = detail?.title ?? "책 제목";
  const totalDisplay = (detail?.totalPages ?? 0) + 1; // 표지 포함 총 페이지
  const canPrev = currentPage > 0;
  const canNext = detail ? currentPage < detail.totalPages : false;

  let imageUrl: string | undefined;
  let pageText = "";
  if (currentPage === 0) {
    imageUrl = detail?.cover ?? undefined;
    pageText = detail?.summary ?? "";
  } else if (detail) {
    const scene = pagesCache[currentPage];
    imageUrl = scene?.imageUrl ?? undefined;
    pageText = scene?.text ?? "";
  }

  /** ---- 라우팅 ---- */
  const handleBack = () => {
    const map: Record<string, string> = {
      community: "/community/feeds",
      myfeeds: "/my/feeds",
      bookmarks: "/my/bookmarks",
    };
    navigate(map[variant] || -1);
  };

  /** ---- 북마크 (community/bookmarks) ---- */
  const initialBookmarked =
    variant === "bookmarks" || state.bookmarked === true || state.isBookmarked === true;
  const [bookmarked, setBookmarked] = useState<boolean>(initialBookmarked);
  useEffect(() => {
    setBookmarked(
      variant === "bookmarks" || state.bookmarked === true || state.isBookmarked === true
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variant]);

  /** ---- 같이보기/혼자보기 (myfeeds) ---- */
  const [isPublic, setIsPublic] = useState<boolean>(state.isPublic ?? state.public ?? false);
  const togglePublic = async () => {
    // TODO: PATCH /api/v1/tales/{id}/visibility { public: !isPublic }
    setIsPublic((v) => !v);
  };

  /** ---- 삭제 & 북마크 해제 모달 ---- */
  // 내 피드 삭제
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [showDoneDelete, setShowDoneDelete] = useState(false);
  const onDeleteClick = () => setShowConfirmDelete(true);
  const onConfirmDelete = async () => {
    // TODO: DELETE /api/v1/tales/{resolvedBookId}
    setShowConfirmDelete(false);
    setShowDoneDelete(true);
  };
  const onCloseDoneDelete = () => {
    setShowDoneDelete(false);
    navigate("/my/feeds");
  };

  // 칭찬하기 모달 상태 추가
  const [showCommentsModal, setShowCommentsModal] = useState(false);

  // 칭찬하기 버튼 클릭 핸들러 수정
  const handlePraiseClick = () => {
    setShowCommentsModal(true);
  };

  // 칭찬 스티커 모달 닫기 핸들러
  const handleClosePraiseStickerModal = () => {
    setShowPraiseStickerModal(false);
    // 스티커가 추가된 후 데이터를 새로고침하려면 여기에 추가 로직 작성
    // 예: detail 데이터 다시 fetch
  };

  // 칭찬하기 모달 상태 추가
  const [showCommentsModal, setShowCommentsModal] = useState(false);

  // 칭찬하기 버튼 클릭 핸들러 수정
  const handlePraiseClick = () => {
    setShowCommentsModal(true);
  };

  // 칭찬 스티커 모달 닫기 핸들러
  const handleClosePraiseStickerModal = () => {
    setShowPraiseStickerModal(false);
    // 스티커가 추가된 후 데이터를 새로고침하려면 여기에 추가 로직 작성
    // 예: detail 데이터 다시 fetch
  };

  // 책갈피 해제(/my/bookmarks)
  const [showConfirmUnbookmark, setShowConfirmUnbookmark] = useState(false);
  const [showDoneUnbookmark, setShowDoneUnbookmark] = useState(false);
  const openUnbookmarkFlow = () => setShowConfirmUnbookmark(true);
  const confirmUnbookmark = async () => {
    // TODO: DELETE /api/v1/bookmarks/{resolvedBookId}
    setShowConfirmUnbookmark(false);
    setShowDoneUnbookmark(true);
  };
  const closeUnbookmarkDone = () => {
    setShowDoneUnbookmark(false);
    setBookmarked(false);
  };

  /** ---- 헤더 오른쪽 ---- */
  const HeaderRight = () => {
    if (variant === "myfeeds") {
      return (
        <div style={{ position: "absolute", top: 0, right: 32, display: "flex", gap: 12 }}>
          <button className={styles.iconBtn} aria-label="삭제하기" onClick={onDeleteClick}>
            <img src={BtnDelete} alt="삭제하기" width={82} height={112} />
          </button>
          <button
            className={styles.iconBtn}
            aria-label="다시 만들기"
            onClick={() => alert("다시 만들기 연결 예정")}
          >
            <img src={BtnRemake} alt="다시 만들기" width={82} height={112} />
          </button>
          <button className={styles.iconBtn} aria-label="마이룸" onClick={() => navigate("/my/room")}>
            <img src={BtnMyRoom} alt="마이룸" width={82} height={112} />
          </button>
        </div>
      );
    }
    return (
      <div style={{ position: "absolute", top: 0, right: 32, display: "flex", gap: 12 }}>
        <button
          className={styles.iconBtn}
          aria-label="신고하기"
          onClick={() => alert("신고하기 모달 연결 예정")}
        >
          <img src={BtnReport} alt="신고하기" width={82} height={112} />
        </button>
        <button className={styles.iconBtn} aria-label="마이룸" onClick={() => navigate("/my/room")}>
          <img src={BtnMyRoom} alt="마이룸" width={82} height={112} />
        </button>
      </div>
    );
  };

  return (
    <>
      {/* 1280x800 스테이지 */}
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

          <HeaderRight />
        </div>

        {/* 페이지 넘김 */}
        <button
          className={`${styles.pageNavLeft} ${styles.iconBtn}`}
          aria-label="이전 페이지"
          onClick={canPrev ? () => setCurrentPage((p) => p - 1) : undefined}
          disabled={!canPrev}
          style={{ opacity: canPrev ? 1 : 0.35, cursor: canPrev ? "pointer" : "default" }}
        >
          <img src={BtnPrevious} alt="이전 페이지" width={72} height={72} />
        </button>
        <button
          className={`${styles.pageNavRight} ${styles.iconBtn}`}
          aria-label="다음 페이지"
          onClick={canNext ? () => setCurrentPage((p) => p + 1) : undefined}
          disabled={!canNext}
          style={{ opacity: canNext ? 1 : 0.35, cursor: canNext ? "pointer" : "default" }}
        >
          <img src={BtnNext} alt="다음 페이지" width={72} height={72} />
        </button>

        {/* 왼쪽 이미지 */}
        {imageUrl && <img className={styles.leftImage} src={imageUrl} alt="책 그림" draggable={false} />}

        {/* 표지에서만 닉네임 */}
        {detail?.nickname && currentPage === 0 && (
          <div className={styles.author}>{`${detail.nickname}\n이야기 친구`}</div>
        )}

        {/* 오른쪽 텍스트 */}
        <div className={styles.story}>{loading && !detail ? "불러오는 중..." : pageText}</div>

        {/* 페이지 번호 */}
        <div className={styles.pager}>{`${currentPage}/${totalDisplay - 1}`}</div>

        {/* 하단 액션 */}
        <div className={styles.bottomLeft}>
          {variant !== "myfeeds" ? (
            // 커뮤니티/책갈피: 북마크 + 칭찬
            <>
              <button
                className={styles.iconBtn}
                aria-label="책갈피"
                onClick={() => {
                  if (
                    (variant === "bookmarks" || state.bookmarked === true || state.isBookmarked === true) &&
                    bookmarked
                  ) {
                    setShowConfirmUnbookmark(true);
                  } else {
                    setBookmarked((v) => !v);
                  }
                }}
              >
                <img src={bookmarked ? BtnUnbookmark : BtnBookmark} alt="책갈피" width={82} height={82} />
              </button>
              <button className={styles.iconBtn} aria-label="칭찬하기" onClick={() => {}}>
                <img src={BtnComments} alt="칭찬하기" width={82} height={82} />
              </button>
            </>
          ) : (
            // 내 피드: 칭찬 + 같이보기/혼자보기
            <>
              <button className={styles.iconBtn} aria-label="칭찬하기" onClick={() => {}}>
                <img src={BtnComments} alt="칭찬하기" width={82} height={82} />
              </button>
              <button
                className={styles.iconBtn}
                aria-label={isPublic ? "혼자보기로 전환" : "같이보기로 전환"}
                onClick={togglePublic}
              >
                <img
                  src={isPublic ? BtnPublic : BtnPrivate}
                  alt={isPublic ? "같이보기" : "혼자보기"}
                  width={82}
                  height={82}
                />
              </button>
            </>
          )}
          <button className={styles.iconBtn} aria-label="칭찬하기" onClick={() => setShowCommentsModal(true)}>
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

      {/* 모달들 */}
      {/* 내 피드 삭제 */}
      <ConfirmDeleteModal
        isOpen={showConfirmDelete}
        onClose={() => setShowConfirmDelete(false)}
        onConfirm={onConfirmDelete}
      />
      <DoneDeleteModal isOpen={showDoneDelete} onClose={onCloseDoneDelete} />

      {/* 칭찬하기 모달 */}
      <CommentsModal
        isOpen={showCommentsModal}
        onClose={() => setShowCommentsModal(false)}
        bookId={String(detail?.taleId)}
        stickerBoardImageUrl={detail?.stickerBoardUrl}
      />

      {/* 책갈피 해제 */}
      <ConfirmDeleteModal
        isOpen={showConfirmUnbookmark}
        onClose={() => setShowConfirmUnbookmark(false)}
        onConfirm={confirmUnbookmark}
      />
      <DoneDeleteModal isOpen={showDoneUnbookmark} onClose={closeUnbookmarkDone} />
    </>
  );
};

export default BookDetailPage;
