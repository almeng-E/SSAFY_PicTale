import React from "react";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";

const SelectTimezonePage: React.FC = () => {
  return (
    <MakeStoryLayout pageTitle="시간대를 선택해주세요">
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>시간대 선택</h1>
        <p>이야기가 펼쳐질 시간대을 선택해주세요!</p>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 시간대 선택 기능 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>시간대별 시간대 (낮/밤/새벽)</li>
            <li>장소별 시간대 (숲/바다/도시)</li>
            <li>계절별 시간대</li>
            <li>사용자 정의 시간대</li>
          </ul>
        </div>
      </div>
    </MakeStoryLayout>
  );
};

export default SelectTimezonePage;
