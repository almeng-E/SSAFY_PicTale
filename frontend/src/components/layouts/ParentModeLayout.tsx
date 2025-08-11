import React from "react";
import BaseLayout from "./core-layouts/BaseLayout";
import { BackButton, HomeButton } from "../ui/HeaderButtons";
import OnboardingBackground from "../../assets/backgrounds/ui/OnboardingBackground.png";

// ParentMode 섹션 전용 Props
type ParentModeLayoutProps = {
  children: React.ReactNode;
  pageTitle?: string; // 페이지 제목 ("부모 설정", "아이 관리" 등)
  // 필요시 오버라이드할 수 있는 다른 슬롯들
  leftSidebar?: React.ReactNode;
  rightSidebar?: React.ReactNode;
  footerItems?: React.ReactNode[];
};

function ParentModeLayout({
  children,
  pageTitle = "보호자 모드",
  leftSidebar,
  rightSidebar,
  footerItems,
}: ParentModeLayoutProps) {
  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 헤더 중앙 - 페이지 제목
  const headerCenter = pageTitle;

  // 마이룸으로 가는 버튼
  const headerRight = <HomeButton />;

  return (
    <div
      style={{
        backgroundImage: `url(${OnboardingBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="parent-mode-background">
      <BaseLayout
        headerLeft={headerLeft}
        headerCenter={headerCenter}
        headerRight={headerRight}
        leftSidebar={leftSidebar}
        rightSidebar={rightSidebar}
        footerItems={footerItems}
        hideFooter={true} // 부모 모드에서는 푸터 숨김
      >
        {children}
      </BaseLayout>
    </div>
  );
}

export default ParentModeLayout;
