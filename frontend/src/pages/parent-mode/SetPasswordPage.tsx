import React from "react";
import ParentModeLayout from "../../components/layouts/ParentModeLayout";

const SetPasswordPage: React.FC = () => {
  return (
    <ParentModeLayout pageTitle="비밀번호 재설정">
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>비밀번호 재설정</h1>
        <p>보호자 모드 접근을 위한 비밀번호를 설정하세요.</p>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 비밀번호 재설정 기능 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>현재 비밀번호 확인</li>
            <li>새 비밀번호 입력</li>
            <li>비밀번호 확인</li>
            <li>보안 질문 설정</li>
            <li>변경 완료 확인</li>
          </ul>
        </div>
      </div>
    </ParentModeLayout>
  );
};

export default SetPasswordPage;
