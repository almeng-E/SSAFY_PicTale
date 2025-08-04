import React from "react";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";

const SelectEmotionPage: React.FC = () => {
  return (
    <MakeStoryLayout pageTitle="감정을 선택해주세요">
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>감정 선택</h1>
        <p>그림책에서 표현할 감정을 선택해주세요!</p>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 감정 선택 기능 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>기본 감정 (기쁨/슬픔/화남/놀람)</li>
            <li>복합 감정</li>
            <li>감정 표현 미리보기</li>
            <li>감정별 색상 팔레트</li>
          </ul>
        </div>
      </div>
    </MakeStoryLayout>
  );
};

export default SelectEmotionPage;
