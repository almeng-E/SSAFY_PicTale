import React from "react";
import CreateCoverLayout from "../../../components/layouts/StoryCreateCoverLayout";

const CreateCoverPage: React.FC = () => {
  return (
    <CreateCoverLayout>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>표지 그리기 페이지</h1>
        <p>그림책의 표지를 디자인해보세요!</p>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 표지 그리기 기능 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>표지 템플릿 선택</li>
            <li>제목 텍스트 편집</li>
            <li>작가명 입력</li>
            <li>표지 이미지 드로잉</li>
            <li>색상 및 스타일 조정</li>
            <li>미리보기 및 저장</li>
          </ul>
        </div>
      </div>
    </CreateCoverLayout>
  );
};

export default CreateCoverPage;
