import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BookDetailLayout from "../../components/layouts/BookDetailLayout";
import StoryBookComponent from "../../components/atoms/StoryBookComponent";
import BookmarkButton from "../../components/atoms/BookmarkButton";
import PraiseButton from "../../components/atoms/PraiseButton";
import ShareButton from "../../components/atoms/ShareButton";
import SaveButton from "../../components/atoms/SaveButton";
import NavArrowButton from "../../components/atoms/NavArrowButton";
import Cafe24Ssurround from "../../assets/fonts/Cafe24Ssurround-v2.0.ttf";
import KoPubWorldBatang from "../../assets/fonts/KoPubWorld Batang Medium.ttf" ;

// 더미 데이터 - API 연동 대비
const dummyBookData = {
  taleId: 3,
  title: "그림책 3 - 구름 위 여행",
  authorNickname: "혜윤",
  subjectName: "판타지",
  coverForList: null,
  page0: {
    leftImage: "/src/assets/backgrounds/stories/polar-region_noon.png",
    rightText: "하얀 구름 위에서 부드러운 바람과 함께하는 여행.",
  },
  pages: [
    {
      sceneSeq: 1,
      sceneArtwork: "/src/assets/backgrounds/stories/dinosaur_noon.png",
      sceneText: "하얀 구름 위로 발을 딛어요.",
    },
    {
      sceneSeq: 2,
      sceneArtwork: "/src/assets/backgrounds/stories/robot-village_noon.png",
      sceneText: "바람이 머리카락을 간질여요.",
    },
    {
      sceneSeq: 3,
      sceneArtwork: "/src/assets/backgrounds/stories/dinosaur_noon.png",
      sceneText: "햇빛이 눈부시게 비쳐요.",
    },
    {
      sceneSeq: 4,
      sceneArtwork: "/src/assets/backgrounds/stories/robot-village_noon.png",
      sceneText: "구름은 솜사탕처럼 부드러워요.",
    },
  ],
};

const BookDetailPageNew: React.FC = () => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [currentPage, setCurrentPage] = useState(0); // 0: 표지, 1~N: 실제 페이지

  // 총 페이지 수 (표지 + 실제 페이지들)
  const totalPages = dummyBookData.pages.length + 1;

  // 페이지 이동 핸들러
  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  // 현재 페이지의 컨텐츠 가져오기
  const getCurrentPageContent = () => {
    if (currentPage === 0) {
      // 표지 페이지
      return {
        leftContent: dummyBookData.page0.leftImage,
        rightContent: dummyBookData.page0.rightText,
        isTitle: true,
      };
    } else {
      // 스토리 페이지
      const pageData = dummyBookData.pages[currentPage - 1];
      return {
        leftContent: pageData.sceneArtwork,
        rightContent: pageData.sceneText,
        isTitle: false,
      };
    }
  };

  const pageContent = getCurrentPageContent();

  // 네비게이션 사이드바 컨텐츠
  const leftSidebarContent =
    currentPage > 0 ? (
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
          onClick={handlePrevPage}
          disabled={currentPage === 0}
        />
      </div>
    ) : null;

  const rightSidebarContent =
    currentPage < totalPages - 1 ? (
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
          onClick={handleNextPage}
          disabled={currentPage === totalPages - 1}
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
        pageTitle={"책 정보"}
        taleId={"123"}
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
                  {pageContent.isTitle ? "📖\n책 표지" : "🖼️\n이미지"}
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
                    {dummyBookData.title}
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
                    작가: {dummyBookData.authorNickname}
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
                    장르: {dummyBookData.subjectName}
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
                    fontSize: "28px",
                    fontWeight: "500",
                    color: "#333",
                    lineHeight: "1.6",
                    fontFamily: "KoPubWorldBatang, serif",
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
                <BookmarkButton
                  isBookmarked={isBookmarked}
                  onClick={() => {
                    setIsBookmarked(!isBookmarked);
                    console.log("북마크 토글:", !isBookmarked);
                  }}
                />
                <PraiseButton onClick={() => console.log("칭찬하기 모달 열기")} />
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
                <ShareButton onClick={() => console.log("공유하기 클릭")} />
                <SaveButton onClick={() => console.log("저장하기 클릭")} />
              </div>
            </div>
          }
        />
      </BookDetailLayout>
    </>
  );
};

export default BookDetailPageNew;
