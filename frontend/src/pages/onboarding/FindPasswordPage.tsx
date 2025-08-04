import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";

const FindPasswordPage: React.FC = () => {
  return (
    <OnboardingLayout>
      <div className="find-password-page">
        <h1>비밀번호 찾기</h1>
        <p>이곳은 비밀번호 찾기 페이지입니다.</p>
        {/* TODO: 비밀번호 찾기 폼 구현 */}
      </div>
    </OnboardingLayout>
  );
};

export default FindPasswordPage;
