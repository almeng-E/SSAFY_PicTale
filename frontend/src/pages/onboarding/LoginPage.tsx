import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { LoginIdInput, LoginPasswordInput } from '../../components/atoms/Input';

const LoginPage: React.FC = () => {
  return (
    <OnboardingLayout>
      <div className="login-page">
        <h1>로그인</h1>
        <p>이곳은 Login 페이지입니다.</p>
        {/* TODO: 로그인 폼 구현 */}
      </div>
    </OnboardingLayout>
  );
};

export default LoginPage;
