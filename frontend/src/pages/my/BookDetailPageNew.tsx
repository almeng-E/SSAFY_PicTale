import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BookDetailLayout from "../../components/layouts/BookDetailLayout";
import StoryBookComponent from "../../components/atoms/StoryBookComponent";
import BookmarkButton from "../../components/atoms/BookmarkButton";
import PraiseButton from "../../components/atoms/PraiseButton";
import ShareButton from "../../components/atoms/ShareButton";
import SaveButton from "../../components/atoms/SaveButton";

const BookDetailPageNew: React.FC = () => {
  const [isBookmarked, setIsBookmarked] = useState(false);

  // 책 상세 정보 표시
  return (
    <BookDetailLayout pageTitle={"책 정보"} taleId={"123"}>
      {/* StoryBook 컴포넌트 */}
      <StoryBookComponent
        leftPage={
          <div style={{ color: "white" }}>
            <h3>왼쪽 페이지</h3>
            <p>여기에 왼쪽 페이지 컨텐츠를 넣을 수 있습니다.</p>
            <p>아마도, page 이미지?</p>
          </div>
        }
        rightPage={
          <div style={{ color: "white" }}>
            <h3>오른쪽 페이지</h3>
            <p>여기에 오른쪽 페이지 컨텐츠를 넣을 수 있습니다.</p>
            <p>아마도, page의 시나리오?</p>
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
                color: "white",
                fontFamily: "KoPubWorldDotum",
                fontSize: "1.2rem",
                fontWeight: "bold",
              }}
            >
              1/10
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
  );
};

export default BookDetailPageNew;
