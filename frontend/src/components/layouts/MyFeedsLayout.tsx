import React, { useState } from "react";
import BaseLayout from "./core-layouts/BaseLayout";
import { BackButton, HomeButton } from "../ui/HeaderButtons";
import BackgroundLayout from "./core-layouts/BackgroundLayout";
import BasicBackground from "../../assets/backgrounds/ui/BasicBackground.png";

import TopicDropdown from "../atoms/TopicDropdown";
import TabMenu from "../atoms/TabMenu";

// Feeds 섹션 전용 Props
type FeedsLayoutProps = {
  children: React.ReactNode;
  pageTitle?: string; // 페이지 제목 ("홍길동 그림책 방", "내 피드" 등)
  // 필요시 오버라이드할 수 있는 다른 슬롯들
  leftSidebar?: React.ReactNode;
  rightSidebar?: React.ReactNode;
  footerItems?: React.ReactNode[];
  selectedTopic: number | null;
  setSelectedTopic: (topic: number | null) => void;
  setSubjectId?: (id: number | undefined) => void;
  setSort?: (sort: string | undefined) => void;
};

function FeedsLayout({
  children,
  pageTitle = "내 그림책 방", // 기본값
  leftSidebar,
  rightSidebar,
  footerItems,
  selectedTopic,
  setSelectedTopic,
  setSubjectId,
  setSort,
}: FeedsLayoutProps) {
  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 헤더 중앙 - 페이지 제목
  const headerCenter =
<div
  style={{
    position: "relative",
    display: "flex",
    justifyContent: "center", // 제목 가운데
    alignItems: "center",     // 세로 중앙
    height: "60px",           // header 높이
    width: "100%",            // 전체 너비
    fontSize: "4rem",       // 폰트 크기
  }}
>
  {pageTitle}
  <div
  style={{
  position: "absolute",
  left: "-90%", // 오른쪽 여백
  bottom: "-30%", // 아래 여백
    }}
  >
    <TabMenu setSort={setSort} />
  </div>
  <div
    style={{
      position: "absolute",
      right: "-80%", // 오른쪽 여백
      bottom: "-30%", // 아래 여백
    }}
  >
    <TopicDropdown
      selectedTopic={selectedTopic}
      setSelectedTopic={setSelectedTopic}
      setSubjectId={setSubjectId}
    />
  </div>
</div>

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
