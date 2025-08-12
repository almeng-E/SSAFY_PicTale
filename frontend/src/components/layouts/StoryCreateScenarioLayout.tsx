import React from "react";
import BaseLayout from "./core-layouts/BaseLayout";
import { BackButton, HomeButton } from "../ui/HeaderButtons";
import { Label } from "../atoms/Typography";

import BackgroundLayout from "./core-layouts/BackgroundLayout";
import BasicBg from "../../assets/backgrounds/ui/BasicBackground.png";

// CreateScenario 섹션 전용 Props
type CreateScenarioLayoutProps = {
  children: React.ReactNode;
  pageTitle?: string; // 헤더 중앙에 표시될 제목
  // 필요시 오버라이드할 수 있는 다른 슬롯들
  leftSidebar?: React.ReactNode;
  rightSidebar?: React.ReactNode;
  footerItems?: React.ReactNode[];
};

function CreateScenarioLayout({
  children,
  pageTitle,
  leftSidebar,
  rightSidebar,
  footerItems,
}: CreateScenarioLayoutProps) {
  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 헤더 중앙
  const headerCenter = pageTitle || "시나리오 생성하기";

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
        hideFooter={true} // ✅ footer 숨김으로 설정
      >
        {children}
      </BaseLayout>
    </BackgroundLayout>
  );
}

export default CreateScenarioLayout;
