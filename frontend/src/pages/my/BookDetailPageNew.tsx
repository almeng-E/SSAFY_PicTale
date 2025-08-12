import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BookDetailLayout from "../../components/layouts/BookDetailLayout";
import StoryBookComponent from "../../components/atoms/StoryBookComponent";

const BookDetailPageNew: React.FC = () => {
  // 책 상세 정보 표시
  return (
    <BookDetailLayout pageTitle={"책 정보"} taleId={"123"}>
      {/* StoryBook 컴포넌트 */}
      <StoryBookComponent
        leftPage={
          <div style={{ color: "white" }}>
            <h3>왼쪽 페이지</h3>
            <p>여기에 왼쪽 페이지 컨텐츠를 넣을 수 있습니다.</p>
          </div>
        }
        rightPage={
          <div style={{ color: "white" }}>
            <h3>오른쪽 페이지</h3>
            <p>여기에 오른쪽 페이지 컨텐츠를 넣을 수 있습니다.</p>
          </div>
        }
        bottomSection={
          <div style={{ color: "white" }}>
            <button style={{ marginRight: "10px", padding: "8px 16px" }}>
              이전
            </button>
            <span>1 / 10</span>
            <button style={{ marginLeft: "10px", padding: "8px 16px" }}>
              다음
            </button>
          </div>
        }
      />
    </BookDetailLayout>
  );
};

export default BookDetailPageNew;
