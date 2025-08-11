import React from "react";
import BackgroundLayout from "./core-layouts/BackgroundLayout";
import CenterLayout from "./core-layouts/CenterLayout";
import OnboardingBg from "../../assets/backgrounds/ui/OnboardingBackground.png";

interface OnboardingLayoutProps {
  children: React.ReactNode;
  backgroundImage?: string;
  pageTitle?: React.ReactNode; // 페이지 제목 (선택사항)
}

const OnboardingLayout: React.FC<OnboardingLayoutProps> = ({
  children,
  backgroundImage,
  pageTitle,
}) => {
  return (
    <BackgroundLayout backgroundImage={backgroundImage || OnboardingBg}>
      <CenterLayout
        centerSlot={<div className="onboarding-container">{children}</div>}
        pageTitle={pageTitle}
      />
    </BackgroundLayout>
  );
};

export default OnboardingLayout;
