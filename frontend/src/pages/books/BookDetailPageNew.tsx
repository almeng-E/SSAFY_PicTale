import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import BookDetailLayout from "../../components/layouts/BookDetailLayout";
import StoryBookComponent from "../../components/atoms/StoryBookComponent";
import BookmarkButton from "../../components/atoms/BookmarkButton";
import PraiseButton from "../../components/atoms/PraiseButton";
import ShareButton from "../../components/atoms/ShareButton";
import NavArrowButton from "../../components/atoms/NavArrowButton";
import { useBookDetailContext } from "../../contexts/BookDetailContext";
import Cafe24Ssurround from "../../assets/fonts/Cafe24Ssurround-v2.0.ttf";
import KoPubWorldBatang from "../../assets/fonts/KoPubWorld Batang Medium.ttf";
import CommentsModal from "../../components/modals/CommentsModal";
import Modal from "../../components/modals/Modal";
import { UserService } from "../../services/user.service";
import { isLoggedIn } from "../../utils/auth";
import { useNotification } from "../../contexts/NotificationProvider";

const BookDetailPageNew: React.FC = () => {
  const navigate = useNavigate();
  const [isCommentsModalOpen, setIsCommentsModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [shareUrl, setShareUrl] = useState<string>("");
  const [myNickname, setMyNickname] = useState<string | null>(null);
  const {addNotification} = useNotification();

  useEffect(() => {
    (async () => {
      try {
        const me = await UserService.getMyProfile();
        setMyNickname(me.nickname || null);
      } catch {
        setMyNickname(null);
      }
    })();
  }, []);

  // Context에서 책 데이터와 페이지 상태 가져오기
  const {
    bookData,
    loading,
    error,
    currentPage,
    totalPages,
    goToPreviousPage,
    goToNextPage,
    getCurrentPageContent,
    canGoPrevious,
    canGoNext,
    toggleBookmark,
    shareBook,
    isBookmarked,
    setIsBookmarked,
    openComments,
    stickers,
    reactionBackgroundUrl,
  } = useBookDetailContext();

  // 로딩 상태
  if (loading) {
    return (
      <BookDetailLayout
        pageTitle={"책 정보"}
        taleId={bookData?.taleId.toString() || ""}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            fontSize: "24px",
          }}
        >
          📚 책을 불러오는 중...
        </div>
      </BookDetailLayout>
    );
  }

  // 에러 상태
  if (error) {
    return (
      <BookDetailLayout pageTitle={"책 정보"} taleId={""}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            fontSize: "18px",
            color: "red",
          }}
        >
          <div>❌ 책을 불러오는데 실패했습니다.</div>
          <div style={{ fontSize: "14px", marginTop: "10px", color: "#666" }}>
            {error}
          </div>
        </div>
      </BookDetailLayout>
    );
  }

  // 책 데이터가 없는 경우
  if (!bookData) {
    return (
      <BookDetailLayout pageTitle={"책 정보"} taleId={""}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            fontSize: "18px",
          }}
        >
          📖 책 정보를 찾을 수 없습니다.
        </div>
      </BookDetailLayout>
    );
  }

  const pageContent = getCurrentPageContent();

  // 네비게이션 사이드바 컨텐츠
  const leftSidebarContent = canGoPrevious ? (
    <div
      style={{
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <NavArrowButton
        variant="prev"
        to="#"
        onClick={goToPreviousPage}
        disabled={!canGoPrevious}
      />
    </div>
  ) : null;

  const rightSidebarContent = canGoNext ? (
    <div
      style={{
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <NavArrowButton
        variant="next"
        to="#"
        onClick={goToNextPage}
        disabled={!canGoNext}
      />
    </div>
  ) : null;

  // 책 상세 정보 표시
  return (
    <>
      <style>
        {`
          @font-face {
            font-family: "Cafe24Ssurround";
            src: url(${Cafe24Ssurround}) format("truetype");
            font-weight: normal;
            font-style: normal;
          }
          @font-face {
            font-family: "KoPubWorldBatang";
            src: url(${KoPubWorldBatang}) format("truetype");
            font-weight: normal;
            font-style: normal;
          }
        `}
      </style>
      <BookDetailLayout
        pageTitle={bookData.title || "책 정보"}
        taleId={bookData?.taleId.toString() || ""}
        leftSidebar={leftSidebarContent}
        rightSidebar={rightSidebarContent}
      >
        {/* StoryBook 컴포넌트 */}
        <StoryBookComponent
          leftPage={
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "20px",
                height: "100%",
                justifyContent: "center",
                paddingLeft: "40px",
              }}
            >
              {/* 페이지 이미지 또는 표지 */}
              {pageContent.leftContent ? (
                <img
                  src={pageContent.leftContent}
                  alt={pageContent.isTitle ? "책 표지" : "스토리 이미지"}
                  style={{
                    aspectRatio: "3/4",
                    width: "75%",
                    // height: "90%",
                    objectFit: "cover",
                    borderRadius: "10px",
                    backgroundColor: "#f0f0f0",
                  }}
                />
              ) : (
                // 이미지가 없을 때 기본 표시
                <div
                  style={{
                    width: "75%",
                    height: "90%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#f0f0f0",
                    borderRadius: "10px",
                    color: "#666",
                    fontSize: "18px",
                    textAlign: "center",
                  }}
                >
                  {pageContent.isTitle ? "📖\n내가 그린 커버" : "🖼️\n이미지"}
                </div>
              )}
            </div>
          }
          rightPage={
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: pageContent.isTitle ? "20px" : "0",
                height: "100%",
                padding: "20px",
                color: "black",
                fontSize: "20px",
                // backgroundColor: "#fefefe",
              }}
            >
              {pageContent.isTitle ? (
                // 표지 페이지 - 제목과 저자 정보 (기존 스타일 유지)
                <>
                  <h1
                    style={{
                      fontSize: "32px",
                      fontWeight: "bold",
                      marginBottom: "20px",
                      color: "#333",
                      textAlign: "center",
                      fontFamily: "Cafe24Ssurround, sans-serif",
                    }}
                  >
                    {bookData.title}
                  </h1>
                  <div
                    style={{
                      fontSize: "24px",
                      color: "#666",
                      marginBottom: "30px",
                      textAlign: "center",
                      fontFamily: "Cafe24Ssurround, sans-serif",
                    }}
                  >
                    작가:{" "}
                    <span
                      onClick={() => {
                        const author = String(bookData.authorNickname || "");
                        if (myNickname && myNickname === author) {
                          navigate("/my/profile");
                        } else {
                          navigate(
                            `/community/profile/${encodeURIComponent(author)}`
                          );
                        }
                      }}
                      style={{
                        color: "#007bff",
                        cursor: "pointer",
                        textDecoration: "underline",
                        textUnderlineOffset: 4,
                      }}
                      title={`${bookData.authorNickname}의 프로필로 이동`}
                    >
                      {bookData.authorNickname}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: "20px",
                      color: "#888",
                      marginBottom: "30px",
                      textAlign: "center",
                      fontFamily: "Cafe24Ssurround, sans-serif",
                    }}
                  >
                    장르: {bookData.subjectName}
                  </div>
                  <p
                    style={{
                      fontSize: "20px",
                      color: "#555",
                      fontStyle: "italic",
                      textAlign: "center",
                      fontFamily: "KoPubWorldBatang, serif",
                    }}
                  >
                    {pageContent.rightContent}
                  </p>
                </>
              ) : (
                // 스토리 페이지 - 중앙 정렬된 텍스트
                <div
                  style={{
                    textAlign: "center",
                    fontSize: "20px",
                    fontWeight: "500",
                    color: "#333",
                    fontFamily: "KoPubWorldBatang, serif",
                    wordSpacing: "5px",
                    lineHeight: "180%",
                  }}
                >
                  {pageContent.rightContent}
                </div>
              )}
            </div>
          }
          bottomSection={
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                padding: "0 2rem",
              }}
            >
              {/* 왼쪽 버튼들 */}
              <div style={{ display: "flex", gap: "1rem" }}>
                <span
                  style={{ visibility: isLoggedIn() ? "visible" : "hidden" }}
                >
                  <BookmarkButton
                    isBookmarked={isBookmarked}
                    onClick={async () => {
                      if (!isLoggedIn()) return;
                      try {
                        await toggleBookmark(!isBookmarked);
                        setIsBookmarked(!isBookmarked);
                        console.log("북마크 토글:", !isBookmarked);
                      } catch (error) {
                        console.error("북마크 토글 실패:", error);
                      }
                    }}
                  />
                </span>
                <span
                  style={{ visibility: isLoggedIn() ? "visible" : "hidden" }}
                >
                  <PraiseButton
                    onClick={async () => {
                      if (!isLoggedIn()) return;
                      try {
                        await openComments();
                        setIsCommentsModalOpen(true);
                      } catch (error) {
                        console.error("댓글/스티커판 로드 실패:", error);
                      }
                    }}
                  />
                </span>
              </div>

              {/* 중앙 페이지 정보 */}
              <span
                style={{
                  // color: "white",
                  // fontFamily: "KoPubWorldDotum",
                  fontSize: "30px",
                  fontWeight: "bold",
                  fontFamily: "Cafe24Ssurround, sans-serif",
                }}
              >
                {currentPage + 1}/{totalPages}
              </span>

              {/* 오른쪽 버튼들 */}
              <div style={{ display: "flex", gap: "1rem" }}>
                {/* 레이아웃 균형을 위한 동일 크기의 빈자리 */}
                <div style={{ visibility: "hidden" }}>
                  <ShareButton onClick={() => {}} />
                </div>
                <ShareButton
                  onClick={async () => {
                    try {
                      const url = await shareBook();
                      setShareUrl(url);
                      setIsShareModalOpen(true);
                    } catch (error) {
                      console.error("공유하기 실패:", error);
                    }
                  }}
                />
              </div>
            </div>
          }
        />
        {/* 댓글/스티커 모달은 로그인일 때만 렌더 */}
        {isLoggedIn() && isCommentsModalOpen && (
          <CommentsModal
            isOpen={isCommentsModalOpen}
            onClose={() => setIsCommentsModalOpen(false)}
            bookId={String(bookData?.taleId ?? "")}
            stickerBoardImageUrl={reactionBackgroundUrl ?? undefined}
            stickers={stickers}
          />
        )}
      </BookDetailLayout>
      {isShareModalOpen && (
        <Modal onClose={() => setIsShareModalOpen(false)}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              minWidth: 320,
            }}
          >
            <h3 style={{ margin: 0 }}>공유 링크</h3>
            <input
              value={shareUrl}
              readOnly
              style={{
                width: "100%",
                padding: "0.5rem",
                border: "1px solid #ddd",
                borderRadius: 6,
              }}
              onFocus={(e) => e.currentTarget.select()}
            />
            <div
              style={{
                display: "flex",
                gap: "0.5rem",
                justifyContent: "flex-end",
              }}
            >
              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(shareUrl);
                    addNotification("링크가 복사되었습니다.");
                  } catch {
                    addNotification("복사에 실패했습니다. 수동으로 복사해주세요.");
                  }
                }}
                style={{
                  padding: "0.5rem 0.75rem",
                  border: "1px solid #ccc",
                  borderRadius: 6,
                  background: "#f7f7f7",
                }}
              >
                복사하기
              </button>
              <button
                onClick={() => setIsShareModalOpen(false)}
                style={{
                  padding: "0.5rem 0.75rem",
                  border: "1px solid #ccc",
                  borderRadius: 6,
                  background: "white",
                }}
              >
                닫기
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

export default BookDetailPageNew;
