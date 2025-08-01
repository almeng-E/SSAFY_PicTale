import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";

const OnboardingCompletePage: React.FC = () => {
  return (
    <OnboardingLayout>
      <div className="onboarding-complete-page">
        <h1>온보딩 완료!</h1>
        <p>온보딩이 성공적으로 완료되었습니다.</p>
        {/* TODO: 완료 페이지 내용 구현 */}
      </div>
    </OnboardingLayout>
  );
};

export default OnboardingCompletePage;
