import React from "react";
import ParentModeLayout from "../../components/layouts/ParentModeLayout";

const FilteringPage: React.FC = () => {
  return (
    <ParentModeLayout pageTitle="금칙어 설정">
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>금칙어 설정</h1>
        <p>자녀가 사용할 수 없는 단어나 표현을 설정하세요.</p>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 금칙어 설정 기능 구현</p>
          <ul
            style={{
              textAlign: "left",
              maxWidth: "400px",
              margin: "0 auto",
            }}
          >
            <li>금칙어 목록 관리</li>
            <li>카테고리별 필터링</li>
            <li>사용자 정의 금칙어</li>
            <li>필터링 강도 조절</li>
            <li>예외 단어 설정</li>
          </ul>
        </div>
      </div>
    </ParentModeLayout>
  );
};

export default FilteringPage;
