import React from "react";
import BookMarksLayout from "../../components/layouts/MyBookMarksLayout";

const MyBookmarksPage: React.FC = () => {
  return (
    <BookMarksLayout>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>내 책갈피</h1>
        <p>여기에 책갈피 내용이 들어갑니다.</p>
      </div>
    </BookMarksLayout>
  );
};

export default MyBookmarksPage;
