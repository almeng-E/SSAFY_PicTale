import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";

const Goodbye: React.FC = () => {
  // TODO: 로그아웃/탈퇴 구분 로직 구현 필요
  const isLogout = true; // 임시로 로그아웃으로 설정

  return (
    <OnboardingLayout>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        {/* 로그아웃시 표시할 내용 */}
        {isLogout && (
          <div>
            <h1>로그아웃 완료</h1>
            <p>안전하게 로그아웃되었습니다.</p>
            <div
              style={{
                marginTop: "2rem",
                padding: "1rem",
                border: "1px dashed #ccc",
                borderRadius: "8px",
              }}
            >
              <p>TODO: 로그아웃 후 처리</p>
              <ul
                style={{
                  textAlign: "left",
                  maxWidth: "300px",
                  margin: "0 auto",
                }}
              >
                <li>세션 정리</li>
                <li>로컬 데이터 클리어</li>
                <li>로그인 페이지로 리다이렉트</li>
              </ul>
            </div>
          </div>
        )}

        {/* 회원탈퇴시 표시할 내용 */}
        {!isLogout && (
          <div>
            <h1>회원탈퇴 완료</h1>
            <p>그동안 이용해 주셔서 감사했습니다.</p>
            <div
              style={{
                marginTop: "2rem",
                padding: "1rem",
                border: "1px dashed #ccc",
                borderRadius: "8px",
              }}
            >
              <p>TODO: 회원탈퇴 후 처리</p>
              <ul
                style={{
                  textAlign: "left",
                  maxWidth: "300px",
                  margin: "0 auto",
                }}
              >
                <li>계정 데이터 삭제</li>
                <li>관련 정보 정리</li>
                <li>웰컴 페이지로 리다이렉트</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </OnboardingLayout>
  );
};

export default Goodbye;
