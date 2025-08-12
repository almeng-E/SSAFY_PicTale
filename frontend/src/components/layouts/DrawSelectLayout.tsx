import React from "react";
import BackgroundLayout from "./core-layouts/BackgroundLayout";
import FocusLayout from "./core-layouts/FocusLayout";
import { BackButton, HomeButton } from "../ui/HeaderButtons";
import { Label } from "../atoms/Typography";
import BasicBg from "../../assets/backgrounds/ui/BasicBackground.png";

// DrawSelect 섹션 전용 Props
type DrawSelectLayoutProps = {
  children: React.ReactNode;
  pageTitle?: string; // 헤더 중앙에 표시될 제목
  footerItems?: React.ReactNode[]; // 필요시 푸터 오버라이드
};

function DrawSelectLayout({
  children,
  pageTitle,
  footerItems,
}: DrawSelectLayoutProps) {
  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 헤더 중앙
  const headerCenter = pageTitle;

  // 마이룸으로 가는 버튼
  const headerRight = <HomeButton />;

  return (
    <BackgroundLayout backgroundImage={BasicBg}>
      <FocusLayout
        headerLeft={headerLeft}
        headerCenter={<Label>{headerCenter}</Label>}
        headerRight={headerRight}
        footerItems={footerItems}
        hideFooter={true} // ✅ footer 숨김으로 설정
      >
        {children}
      </FocusLayout>
    </BackgroundLayout>
  );
}

export default DrawSelectLayout;
