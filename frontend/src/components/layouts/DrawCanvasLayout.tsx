import React from "react";
import BaseLayout from "./core-layouts/BaseLayout";
import { BackButton, HomeButton } from "../ui/HeaderButtons";

// Canvas 섹션 전용 Props
type CanvasLayoutProps = {
  children: React.ReactNode;
  pageTitle?: string; // 쿼리스트링에서 받아온 페이지 제목 (단어)
  // 필요시 오버라이드할 수 있는 다른 슬롯들
  leftSidebar?: React.ReactNode;
  rightSidebar?: React.ReactNode;
};

function CanvasLayout({
  children,
  pageTitle = "캔버스", // 기본값
  leftSidebar,
  rightSidebar,
}: CanvasLayoutProps) {
  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 헤더 중앙 - 쿼리스트링에서 받은 페이지 제목
  const headerCenter = pageTitle;

  // 마이홈으로 가는 버튼
  const headerRight = <HomeButton label="마이홈" />;

  return (
    <BaseLayout
      headerLeft={headerLeft}
      headerCenter={headerCenter}
      headerRight={headerRight}
      leftSidebar={leftSidebar}
      rightSidebar={rightSidebar}
      footerItems={[]} // 빈 배열로 footer 제거
    >
      {children}
    </BaseLayout>
  );
}

export default CanvasLayout;
