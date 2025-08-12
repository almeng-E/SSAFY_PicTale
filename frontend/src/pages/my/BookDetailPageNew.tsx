import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BookDetailLayout from "../../components/layouts/BookDetailLayout";

const BookDetailPageNew: React.FC = () => {
  // 책 상세 정보 표시
  return (
    <BookDetailLayout pageTitle={"책 정보"} taleId={"123"}>
      <div
        style={{
          padding: "2rem",
          height: "100%",
          overflow: "auto",
        }}
      >
        {/* 책 기본 정보 */}
        <div
          style={{
            marginBottom: "2rem",
            textAlign: "center",
          }}
        >
          책 정보 페이지
        </div>
      </div>
    </BookDetailLayout>
  );
};

export default BookDetailPageNew;
