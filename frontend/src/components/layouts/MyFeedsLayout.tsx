import React, { useState } from "react";
import BaseLayout from "./core-layouts/BaseLayout";
import { BackButton, HomeButton } from "../ui/HeaderButtons";
import BackgroundLayout from "./core-layouts/BackgroundLayout";
import BasicBackground from "../../assets/backgrounds/ui/BasicBackground.png";

// Feeds 섹션 전용 Props
type FeedsLayoutProps = {
  children: React.ReactNode;
  pageTitle?: string; // 페이지 제목 ("홍길동 그림책 방", "내 피드" 등)
  // 필요시 오버라이드할 수 있는 다른 슬롯들
  leftSidebar?: React.ReactNode;
  rightSidebar?: React.ReactNode;
  footerItems?: React.ReactNode[];
};

function FeedsLayout({
  children,
  pageTitle = "내 그림책 방", // 기본값
  leftSidebar,
  rightSidebar,
  footerItems,
}: FeedsLayoutProps) {
  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 헤더 중앙 - 페이지 제목
  const headerCenter = pageTitle;

  // 마이룸으로 가는 버튼
  const headerRight = <HomeButton />;

  
  return (
    <BackgroundLayout backgroundImage={BasicBackground}>
      <BaseLayout
        headerLeft={headerLeft}
        headerCenter={headerCenter}
        headerRight={headerRight}
        leftSidebar={leftSidebar}
        rightSidebar={rightSidebar}
        footerItems={footerItems}
      >
        {children}
      </BaseLayout>
    </BackgroundLayout>
  );
}

export default FeedsLayout;
