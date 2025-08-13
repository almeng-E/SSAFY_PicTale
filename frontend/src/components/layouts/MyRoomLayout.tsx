import React from "react";
import BackgroundLayout from "./core-layouts/BackgroundLayout";
import FocusLayout from "./core-layouts/FocusLayout";
import { BackButton, NotificationsButton } from "../ui/HeaderButtons";
import { Label } from "../atoms/Typography";
import MyRoomBackground from "../../assets/backgrounds/ui/MyRoomBackground.jpg";

// MyRoomLayout 섹션 전용 Props
type MyRoomLayoutProps = {
  children: React.ReactNode;
  pageTitle?: string; // 헤더 중앙에 표시될 제목
  footerItems?: React.ReactNode[]; // 필요시 푸터 오버라이드
};

function MyRoomLayout({
  children,
  pageTitle,
  footerItems,
}: MyRoomLayoutProps) {
  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 헤더 중앙
  const headerCenter = pageTitle;

  // 소식함 모달 버튼
  const headerRight = <NotificationsButton />;

  return (
    <BackgroundLayout backgroundImage={MyRoomBackground}>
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

export default MyRoomLayout;
