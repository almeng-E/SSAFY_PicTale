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
        </div>
      </div>
    </CreateScenarioLayout>
  );
};

export default CreateScenarioPage;
