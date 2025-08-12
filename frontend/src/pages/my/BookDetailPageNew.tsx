import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BookDetailLayout from "../../components/layouts/BookDetailLayout";
import StoryBookComponent from "../../components/atoms/StoryBookComponent";

const BookDetailPageNew: React.FC = () => {
  // 책 상세 정보 표시
  return (
    <BookDetailLayout pageTitle={"책 정보"} taleId={"123"}>
      {/* StoryBook 컴포넌트 */}
      <StoryBookComponent />
    </BookDetailLayout>
  );
};

export default BookDetailPageNew;
