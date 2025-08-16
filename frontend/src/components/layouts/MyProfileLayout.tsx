import React from "react";
import BaseLayout from "./core-layouts/BaseLayout";
import {
  BackButton,
  HomeButton,
  ParentModeButton,
  ButtonGroup,
} from "../ui/HeaderButtons";
import BackgroundLayout from "./core-layouts/BackgroundLayout";
import MyProfileBackGround from "../../assets/backgrounds/ui/MyProfileBackGround.svg";

import { Label } from "../atoms/Typography";

// MyProfile 섹션 전용 Props
type ProfileLayoutProps = {
  children: React.ReactNode;
  pageTitle?: string; // 페이지 제목 ("홍길동 방", "내 프로필" 등)
  // 필요시 오버라이드할 수 있는 다른 슬롯들
  leftSidebar?: React.ReactNode;
  rightSidebar?: React.ReactNode;
  footerItems?: React.ReactNode[];
  headerRight?: React.ReactNode; // headerRight prop 추가
};

function ProfileLayout({
  children,
  pageTitle = "내 프로필", // 기본값
  leftSidebar,
  rightSidebar,
}: ProfileLayoutProps) {
  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 헤더 중앙 - 페이지 제목
  const headerCenter = pageTitle;

  // 마이룸으로 가는 버튼
  const headerRight = (
    <ButtonGroup>
      <ParentModeButton />
      <HomeButton />
    </ButtonGroup>
  );

  return (
    <BackgroundLayout backgroundImage={MyProfileBackGround}>
      <BaseLayout
        headerLeft={headerLeft}
        headerCenter={<Label>{headerCenter}</Label>}
        headerRight={headerRight}
        leftSidebar={leftSidebar}
        rightSidebar={rightSidebar}
        hideFooter={true} // ✅ footer 숨김으로 설정
      >
        {children}
      </BaseLayout>
    </BackgroundLayout>
  );
}

export default ProfileLayout;
