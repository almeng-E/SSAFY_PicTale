import React from "react";
import MakeStoryLayout from "../../../components/layouts/MakeStoryLayout";

const SelectActionPage: React.FC = () => {
  return (
    <MakeStoryLayout selectTarget="액션을">
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>액션 선택</h1>
        <p>그림책에서 일어날 액션을 선택해주세요!</p>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 액션 선택 기능 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>기본 액션 (달리기/점프/걷기)</li>
            <li>상호작용 액션</li>
            <li>감정 표현 액션</li>
            <li>액션 조합하기</li>
          </ul>
        </div>
      </div>
    </MakeStoryLayout>
  );
};

export default SelectActionPage;
