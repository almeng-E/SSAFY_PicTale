import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";

const WelcomePage: React.FC = () => {
  return (
    <OnboardingLayout>
      <div className="welcome-page">
        <h1>환영합니다!</h1>
        <p>이곳은 Welcome 페이지입니다.</p>
        {/* TODO: Welcome 페이지 내용 구현 */}
      </div>
    </OnboardingLayout>
  );
};

export default WelcomePage;
