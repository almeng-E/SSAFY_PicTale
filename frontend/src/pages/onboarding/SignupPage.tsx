import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";

const SignupPage: React.FC = () => {
  return (
    <OnboardingLayout>
      <div className="signup-page">
        <h1>회원가입</h1>
        <p>이곳은 Signup 페이지입니다.</p>
        {/* TODO: 회원가입 폼 구현 */}
      </div>
    </OnboardingLayout>
  );
};

export default SignupPage;
