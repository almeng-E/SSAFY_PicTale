import React from "react";
import DrawSelectLayout from "../../components/layouts/DrawSelectLayout";

const DrawSelectPage: React.FC = () => {
  return (
    <DrawSelectLayout pageTitle="그리고 싶은 단어 주제를 골라주세요">
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>그림 선택 페이지</h1>
        <p>여기에서 그릴 주제를 선택합니다.</p>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 그림 선택 기능 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "300px", margin: "0 auto" }}
          >
            <li>주제 카테고리 표시</li>
            <li>선택 인터랙션</li>
            <li>미리보기 기능</li>
            <li>다음 단계로 이동</li>
          </ul>
        </div>
      </div>
    </DrawSelectLayout>
  );
};

export default DrawSelectPage;
