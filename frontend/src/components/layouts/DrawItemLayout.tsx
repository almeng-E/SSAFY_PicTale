import React from "react";
import BaseLayout from "./core-layouts/BaseLayout";
import {
  BackButton,
  HomeButton,
  DeleteImageButton,
  ButtonGroup,
} from "../ui/HeaderButtons";
import { Label } from "../atoms/Typography";

import BackgroundLayout from "./core-layouts/BackgroundLayout";
import BasicBg from "../../assets/backgrounds/ui/BasicBackground.png";

// DrawItem 섹션 전용 Props
type DrawItemLayoutProps = {
  children: React.ReactNode;
  pageTitle?: string; // 헤더 중앙에 표시될 제목
  onDelete?: () => void; // 삭제 기능 콜백
  // 필요시 오버라이드할 수 있는 다른 슬롯들
  leftSidebar?: React.ReactNode;
  rightSidebar?: React.ReactNode;
  footerItems?: React.ReactNode[];
};

function DrawItemLayout({
  children,
  pageTitle,
  onDelete,
  leftSidebar,
  rightSidebar,
  footerItems,
}: DrawItemLayoutProps) {
  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 헤더 중앙
  const headerCenter = pageTitle || "";

  // 삭제하기 + 마이룸 버튼
  const headerRight = (
    <ButtonGroup>
      {/* <DeleteImageButton onDelete={onDelete} /> */}
      <HomeButton />
    </ButtonGroup>
  );

  return (
    <BackgroundLayout backgroundImage={BasicBg}>
      <BaseLayout
        headerLeft={headerLeft}
        headerCenter={<Label>{headerCenter}</Label>}
        headerRight={headerRight}
        leftSidebar={leftSidebar}
        rightSidebar={rightSidebar}
        footerItems={footerItems}
        hideFooter={true} // ✅ footer 숨김으로 설정
      >
        {children}
      </BaseLayout>
    </BackgroundLayout>
  );
}

export default DrawItemLayout;
