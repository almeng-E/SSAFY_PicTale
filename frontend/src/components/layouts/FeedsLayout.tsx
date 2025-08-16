import React from "react";
import BaseLayout from "./core-layouts/BaseLayout";
import { BackButton, HomeButton } from "../ui/HeaderButtons";
import BackgroundLayout from "./core-layouts/BackgroundLayout";
import BasicBackground from "../../assets/backgrounds/ui/BasicBackground.png";

import { Label } from "../atoms/Typography";

import TabMenu from "../atoms/TabMenu";
import TopicDropdown from "../atoms/TopicDropdown";
import HeaderPortal from "./core-layouts/HeaderPortal";
import { isLoggedIn } from "../../utils/auth";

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
  pageTitle = "이야기 놀이터", // 기본값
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

  // 헤더 중앙 - 페이지 제목 (절대 배치 요소 제거)
  const headerCenter = pageTitle;
  // 마이룸으로 가는 버튼
  const headerRight = <HomeButton />;

  return (
    <BackgroundLayout backgroundImage={BasicBackground}>
      <BaseLayout
        headerLeft={headerLeft}
        headerCenter={<Label>{headerCenter}</Label>}
        headerRight={headerRight}
        leftSidebar={leftSidebar}
        rightSidebar={rightSidebar}
        footerItems={footerItems}
      >
        {children}
        {/* 헤더 기준 절대 배치: 다른 페이지에 영향 없음 */}
        <HeaderPortal>
          <div
            style={{ position: "absolute", left: "20%", bottom: 8, zIndex: 2 }}
          >
            <TabMenu
              setSort={setSort}
              visibleTabs={
                isLoggedIn()
                  ? ["popular", "latest", "following"]
                  : ["popular", "latest"]
              }
            />
          </div>
          <div
            style={{ position: "absolute", right: "20%", bottom: 8, zIndex: 2 }}
          >
            <TopicDropdown
              selectedTopic={selectedTopic}
              setSelectedTopic={setSelectedTopic}
              setSubjectId={setSubjectId}
            />
          </div>
        </HeaderPortal>
      </BaseLayout>
    </BackgroundLayout>
  );
}

export default FeedsLayout;
