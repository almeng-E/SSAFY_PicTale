import React from "react";
import BaseLayout from "./core-layouts/BaseLayout";
import { BackButton, HomeButton } from "../ui/HeaderButtons";
import BackgroundLayout from "./core-layouts/BackgroundLayout";
import BasicBg from "../../assets/backgrounds/ui/BasicBackground.png";
import { Label } from "../atoms/Typography";

// MakeStory 섹션 전용 Props
type MakeStoryLayoutProps = {
  children: React.ReactNode;
  pageTitle?: string; // 페이지 제목 ("주제를 골라주세요", "배경을 골라주세요" 등)
  // 필요시 오버라이드할 수 있는 다른 슬롯들
  leftSidebar?: React.ReactNode;
  rightSidebar?: React.ReactNode;
  footerItems?: React.ReactNode[];
};

function MakeStoryLayout({
  children,
  pageTitle = "항목을 골라주세요", // 기본값
  leftSidebar,
  rightSidebar,
  footerItems,
}: MakeStoryLayoutProps) {
  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 헤더 중앙 - 페이지 제목
  const headerCenter = pageTitle;

  // 마이룸으로 가는 버튼
  const headerRight = <HomeButton />;

  return (
    <BackgroundLayout backgroundImage={BasicBg}>
      <BaseLayout
        headerLeft={headerLeft}
        headerCenter={<Label>{headerCenter}</Label>}
        headerRight={headerRight}
        leftSidebar={leftSidebar}
        rightSidebar={rightSidebar}
        footerItems={footerItems}
        // hideFooter={true} // ✅ footer 숨김으로 설정
      >
        {children}
      </BaseLayout>
    </BackgroundLayout>
  );
}

export default MakeStoryLayout;
