import React from "react";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";

const SelectSubjectPage: React.FC = () => {
  return (
    <MakeStoryLayout pageTitle="주제를 선택해주세요">
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>그림책 주제 선택</h1>
        <p>어떤 주제로 그림책을 만들까요?</p>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 주제 선택 기능 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>주제 카테고리 목록</li>
            <li>주제별 미리보기</li>
            <li>사용자 정의 주제</li>
            <li>인기 주제 추천</li>
          </ul>
        </div>
      </div>
    </MakeStoryLayout>
  );
};

export default SelectSubjectPage;
