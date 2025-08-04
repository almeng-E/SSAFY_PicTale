import React from "react";
import { Link, useNavigate } from "react-router-dom";
import BaseLayout from "./core-layouts/BaseLayout";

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
  const navigate = useNavigate();

  // 뒤로가기 버튼
  const headerLeft = (
    <button
      style={{
        background: "none",
        border: "none",
        color: "white",
        cursor: "pointer",
        fontSize: "1rem",
        padding: "0.5rem",
        borderRadius: "4px",
        transition: "background-color 0.2s",
      }}
      onClick={() => navigate(-1)}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "transparent";
      }}
    >
      ← 뒤로
    </button>
  );

  // 헤더 중앙 - 페이지 제목
  const headerCenter = pageTitle;

  // 친구추가 + 마이홈 버튼
  const headerRight = (
    <div style={{ display: "flex", gap: "0.5rem" }}>
      <button
        style={{
          color: "white",
          padding: "0.5rem 1rem",
          borderRadius: "4px",
          background: "rgba(40, 167, 69, 0.8)", // 친구추가는 초록색 계열
          border: "none",
          cursor: "pointer",
          textDecoration: "none",
          transition: "background-color 0.2s",
        }}
        onClick={() => {
          // TODO: 친구추가 기능 구현 !!
          console.log("친구추가 버튼 클릭");
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(40, 167, 69, 1)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(40, 167, 69, 0.8)";
        }}
      >
        👥 친구추가
      </button>
      <Link
        to="/my/room"
        style={{
          color: "white",
          padding: "0.5rem 1rem",
          borderRadius: "4px",
          background: "rgba(255,255,255,0.1)",
          textDecoration: "none",
          transition: "background-color 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.2)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)";
        }}
      >
        🏠 마이홈
      </Link>
    </div>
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
