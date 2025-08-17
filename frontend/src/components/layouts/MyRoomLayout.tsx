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
  onLoggedOut?: () => void; // 로그아웃 콜백 (옵션)
};

function MyRoomLayout({
  children,
  pageTitle,
  footerItems,
  onLoggedOut,
}: MyRoomLayoutProps) {
  // 로그인 상태 확인
  const isLoggedIn = () => {
    return localStorage.getItem("accessToken") !== null;
  };

  // 로그아웃 핸들러
  const handleLogout = () => {
    try {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      console.log("로그아웃 처리: 토큰 삭제 완료");
    } catch {
      // no-op
    }
    try {
      // 임시 저장 스토리/선택 상태 정리
      localStorage.removeItem("pictale_temp_selection");
      localStorage.removeItem("pictale_temp_book");
      localStorage.removeItem("pictale_temp_book_state");
    } catch {
      // no-op
    }
    try {
      onLoggedOut?.();
    } catch {
      // no-op
    }
  };

  // 조건부 헤더 왼쪽 버튼
  const headerLeft = isLoggedIn() ? (
    <LogoutButton onClick={handleLogout} />
  ) : null;

  // 헤더 중앙
  const headerCenter = pageTitle;

  // 소식함 모달 버튼
  const headerRight = isLoggedIn() ? <NotificationsButton /> : null;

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
