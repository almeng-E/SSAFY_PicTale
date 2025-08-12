import React from "react";
import BaseLayout from "./core-layouts/BaseLayout";
import { BackButton, HomeButton } from "../ui/HeaderButtons";

// BookMarks 섹션 전용 Props
type BookMarksProps = {
  children: React.ReactNode;
  pageTitle?: string; // 페이지 제목 ("사용자의 책갈피" 등)
  // 필요시 오버라이드할 수 있는 다른 슬롯들
  leftSidebar?: React.ReactNode;
  rightSidebar?: React.ReactNode;
  footerItems?: React.ReactNode[];
};

function BookMarks({
  children,
  pageTitle = "내 책갈피", // 기본값
  leftSidebar,
  rightSidebar,
  footerItems,
}: BookMarksProps) {
  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 헤더 중앙 - 페이지 제목
  const headerCenter = pageTitle;

  // 마이룸으로 가는 버튼
  const headerRight = <HomeButton />;

  return (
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
  );
}

export default BookMarks;
