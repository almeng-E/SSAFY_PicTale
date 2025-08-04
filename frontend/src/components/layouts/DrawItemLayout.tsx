import React from "react";
import BaseLayout from "./core-layouts/BaseLayout";
import {
  BackButton,
  HomeButton,
  DeleteButton,
  ButtonGroup,
} from "../ui/HeaderButtons";

// DrawItem 섹션 전용 Props
type DrawItemLayoutProps = {
  children: React.ReactNode;
  onDelete?: () => void; // 삭제 기능 콜백
  // 필요시 오버라이드할 수 있는 다른 슬롯들
  leftSidebar?: React.ReactNode;
  rightSidebar?: React.ReactNode;
  footerItems?: React.ReactNode[];
};

function DrawItemLayout({
  children,
  onDelete,
  leftSidebar,
  rightSidebar,
  footerItems,
}: DrawItemLayoutProps) {
  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 헤더 중앙 - 빈 값
  const headerCenter = "";

  // 삭제하기 + 마이룸 버튼
  const headerRight = (
    <ButtonGroup>
      <DeleteButton onDelete={onDelete} />
      <HomeButton />
    </ButtonGroup>
  );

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

export default DrawItemLayout;
