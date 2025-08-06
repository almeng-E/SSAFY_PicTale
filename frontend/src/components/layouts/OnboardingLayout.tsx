import React from "react";
import BackgroundLayout from "./core-layouts/BackgroundLayout";
import CenterLayout from "./core-layouts/CenterLayout";
import OnboardingBg from "../../assets/backgrounds/ui/OnboardingBackground.png";

interface OnboardingLayoutProps {
  children: React.ReactNode;
  backgroundImage?: string;
}

const OnboardingLayout: React.FC<OnboardingLayoutProps> = ({
  children,
  backgroundImage,
}) => {
  return (
    <BackgroundLayout backgroundImage={backgroundImage || OnboardingBg}>
      <CenterLayout
        centerSlot={<div className="onboarding-container">{children}</div>}
      />
    </BackgroundLayout>
  );
};

export default OnboardingLayout;
