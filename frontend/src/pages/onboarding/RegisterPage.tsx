import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";

const RegisterPage: React.FC = () => {
  return (
    <OnboardingLayout>
      <div className="register-page">
        <h1>등록</h1>
        <p>이곳은 Register 페이지입니다.</p>
        {/* TODO: 등록 폼 구현 */}
      </div>
    </OnboardingLayout>
  );
};

export default RegisterPage;
