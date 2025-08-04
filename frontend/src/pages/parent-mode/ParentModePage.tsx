import React from "react";
import ParentModeLayout from "../../components/layouts/ParentModeLayout";

const ParentModePage: React.FC = () => {
  return (
    <ParentModeLayout pageTitle="보호자 모드">
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>보호자 모드</h1>
        <p>자녀의 안전한 앱 사용을 위한 설정을 관리하세요.</p>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 보호자 모드 기능 구현</p>
          <ul
            style={{
              textAlign: "left",
              maxWidth: "400px",
              margin: "0 auto",
            }}
          >
            <li>자녀 계정 관리</li>
            <li>사용 시간 제한</li>
            <li>콘텐츠 필터링</li>
            <li>활동 리포트</li>
            <li>안전 설정</li>
          </ul>
        </div>
      </div>
    </ParentModeLayout>
  );
};

export default ParentModePage;
