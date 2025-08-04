import React from "react";
import FocusLayout from "./core-layouts/FocusLayout";
import { BackButton, HomeButton } from "../ui/HeaderButtons";

// DrawSelect 섹션 전용 Props
type DrawSelectLayoutProps = {
  children: React.ReactNode;
  headerCenter?: React.ReactNode; // 필요시 헤더 중앙 오버라이드
  footerItems?: React.ReactNode[]; // 필요시 푸터 오버라이드
};

function DrawSelectLayout({
  children,
  headerCenter,
  footerItems,
}: DrawSelectLayoutProps) {
  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 마이룸으로 가는 버튼
  const headerRight = <HomeButton />;

  return (
    <FocusLayout
      headerLeft={headerLeft}
      headerCenter={headerCenter}
      headerRight={headerRight}
      footerItems={footerItems}
    >
      {children}
    </FocusLayout>
  );
}

export default DrawSelectLayout;
