import React from "react";
import CenterLayout from "./core-layouts/CenterLayout";

interface OnboardingLayoutProps {
  children: React.ReactNode;
}

const OnboardingLayout: React.FC<OnboardingLayoutProps> = ({ children }) => {
  return (
    <CenterLayout
      centerSlot={<div className="onboarding-container">{children}</div>}
    />
  );
};

export default OnboardingLayout;
