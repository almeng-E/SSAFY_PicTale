import React from "react";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";

const SelectCharacterPage: React.FC = () => {
  return (
    <MakeStoryLayout pageTitle="등장인물을 선택해주세요">
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>등장인물 선택</h1>
        <p>그림책의 주인공을 선택해주세요!</p>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 등장인물 선택 기능 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>등장인물 갤러리</li>
            <li>등장인물 커스터마이징</li>
            <li>내가 그린 등장인물</li>
            <li>등장인물 프리셋</li>
          </ul>
        </div>
      </div>
    </MakeStoryLayout>
  );
};

export default SelectCharacterPage;
