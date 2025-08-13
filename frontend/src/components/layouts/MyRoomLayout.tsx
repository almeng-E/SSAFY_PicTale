import React from "react";
import BackgroundLayout from "./core-layouts/BackgroundLayout";
import FocusLayout from "./core-layouts/FocusLayout";
import { LogoutButton, NotificationsButton } from "../ui/HeaderButtons";
import { Label } from "../atoms/Typography";
import MyRoomBackground from "../../assets/backgrounds/ui/MyRoomBackground.jpg";

// MyRoomLayout 섹션 전용 Props
type MyRoomLayoutProps = {
  children: React.ReactNode;
  pageTitle?: string; // 헤더 중앙에 표시될 제목
  footerItems?: React.ReactNode[]; // 필요시 푸터 오버라이드
};

function MyRoomLayout({ children, pageTitle, footerItems }: MyRoomLayoutProps) {
  // 로그인 상태 확인
  const isLoggedIn = () => {
    return localStorage.getItem("authToken") !== null;
  };

  // 로그아웃 핸들러
  const handleLogout = () => {
    // TODO: 실제 로그아웃 로직 구현
    console.log("로그아웃 처리");
    // localStorage.removeItem("authToken");
    // 로그아웃 후 리다이렉트 등의 로직 추가 예정
  };

  // 조건부 헤더 왼쪽 버튼
  const headerLeft = isLoggedIn() ? (
    <LogoutButton onClick={handleLogout} />
  ) : null;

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
