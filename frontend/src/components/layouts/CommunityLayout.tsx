import React from "react";
import BaseLayout from "./core-layouts/BaseLayout";
import {
  BackButton,
  HomeButton,
  AddFriendButton,
  ButtonGroup,
} from "../ui/HeaderButtons";

// Community 섹션 전용 Props
type CommunityLayoutProps = {
  children: React.ReactNode;
  pageTitle?: string; // 페이지 제목 ("커뮤니티", "친구 목록" 등)
  // 필요시 오버라이드할 수 있는 다른 슬롯들
  leftSidebar?: React.ReactNode;
  rightSidebar?: React.ReactNode;
  footerItems?: React.ReactNode[];
};

function CommunityLayout({
  children,
  pageTitle = "커뮤니티", // 기본값
  leftSidebar,
  rightSidebar,
  footerItems,
}: CommunityLayoutProps) {
  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 헤더 중앙 - 페이지 제목
  const headerCenter = pageTitle;

  // 친구추가 + 마이홈 버튼
  const headerRight = (
    <ButtonGroup>
      <AddFriendButton
        onClick={() => {
          // TODO: 친구추가 기능 구현
          console.log("친구추가 버튼 클릭");
        }}
      />
      <HomeButton label="마이홈" />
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

export default CommunityLayout;
