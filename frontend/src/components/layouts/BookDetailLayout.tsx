import React from "react";
import BaseLayout from "./core-layouts/BaseLayout";
import {
  BackButton,
  HomeButton,
  ReportButton,
  ButtonGroup,
} from "../ui/HeaderButtons";
import { Label } from "../atoms/Typography";
import { isLoggedIn } from "../../utils/auth";

import BackgroundLayout from "./core-layouts/BackgroundLayout";
import BlankBg from "../../assets/backgrounds/ui/MyProfileBgBlank.svg";

// BookDetail 섹션 전용 Props
type BookDetailLayoutProps = {
  children: React.ReactNode;
  pageTitle?: string; // 헤더 중앙에 표시될 제목
  taleId?: string; // 신고할 동화의 ID
  // 필요시 오버라이드할 수 있는 다른 슬롯들
  leftSidebar?: React.ReactNode;
  rightSidebar?: React.ReactNode;
  footerItems?: React.ReactNode[];
};

function BookDetailLayout({
  children,
  pageTitle,
  taleId,
  leftSidebar,
  rightSidebar,
  footerItems,
}: BookDetailLayoutProps) {
  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 헤더 중앙
  const headerCenter = pageTitle || "책 제목";

  // 마이룸으로 가는 버튼과 신고 버튼
  const headerRight = (
    <ButtonGroup>
      {taleId && isLoggedIn() && <ReportButton taleId={taleId} />}
      <HomeButton />
    </ButtonGroup>
  );

  return (
    <BackgroundLayout backgroundImage={BlankBg}>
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

export default BookDetailLayout;
