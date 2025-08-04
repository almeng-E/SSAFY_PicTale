import React from "react";
import CreateScenarioLayout from "../../../components/layouts/StoryCreateScenarioLayout";

const CreateScenarioPage: React.FC = () => {
  return (
    <CreateScenarioLayout>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>시나리오 생성 페이지</h1>
        <p>AI와 함께 그림책 시나리오를 만들어보세요!</p>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 시나리오 생성 기능 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>선택한 요소들 요약 표시</li>
            <li>AI 시나리오 생성</li>
            <li>시나리오 편집 도구</li>
            <li>페이지별 구성</li>
            <li>미리보기 기능</li>
            <li>저장 및 다음 단계</li>
          </ul>
        </div>
      </div>
    </CreateScenarioLayout>
  );
};

export default CreateScenarioPage;
