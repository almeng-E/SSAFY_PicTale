import React from "react";
import ParentModeLayout from "../../components/layouts/ParentModeLayout";

const DeleteAccount: React.FC = () => {
  return (
    <ParentModeLayout pageTitle="회원 탈퇴">
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>회원 탈퇴</h1>
        <p>정말로 계정을 삭제하시겠습니까?</p>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #dc3545",
            borderRadius: "8px",
            backgroundColor: "#fff5f5",
          }}
        >
          <p style={{ color: "#dc3545", fontWeight: "bold" }}>⚠️ 주의사항</p>
          <ul
            style={{
              textAlign: "left",
              maxWidth: "400px",
              margin: "0 auto",
              color: "#666",
            }}
          >
            <li>탈퇴시 모든 데이터가 삭제됩니다</li>
            <li>작성한 그림책이 모두 사라집니다</li>
            <li>복구가 불가능합니다</li>
            <li>동일 계정으로 재가입 제한이 있을 수 있습니다</li>
          </ul>
        </div>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 회원탈퇴 기능 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>본인 확인 (비밀번호 입력)</li>
            <li>탈퇴 사유 선택</li>
            <li>최종 확인 체크박스</li>
            <li>탈퇴 처리 API 호출</li>
            <li>Goodbye 페이지로 리다이렉트</li>
          </ul>
        </div>
      </div>
    </ParentModeLayout>
  );
};

export default DeleteAccount;
