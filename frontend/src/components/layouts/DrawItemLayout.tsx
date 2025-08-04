import React from "react";
import { Link, useNavigate } from "react-router-dom";
import BaseLayout from "./core-layouts/BaseLayout";

// DrawItem 섹션 전용 Props
type DrawItemLayoutProps = {
  children: React.ReactNode;
  onDelete?: () => void; // 삭제 기능 콜백
  // 필요시 오버라이드할 수 있는 다른 슬롯들
  leftSidebar?: React.ReactNode;
  rightSidebar?: React.ReactNode;
  footerItems?: React.ReactNode[];
};

function DrawItemLayout({
  children,
  onDelete,
  leftSidebar,
  rightSidebar,
  footerItems,
}: DrawItemLayoutProps) {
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

  // 헤더 중앙 - 빈 값
  const headerCenter = "";

  // 삭제하기 + 마이룸 버튼
  const headerRight = (
    <div style={{ display: "flex", gap: "0.5rem" }}>
      <button
        style={{
          color: "white",
          padding: "0.5rem 1rem",
          borderRadius: "4px",
          background: "rgba(220, 53, 69, 0.8)", // 삭제 버튼은 빨간색 계열
          border: "none",
          cursor: "pointer",
          textDecoration: "none",
          transition: "background-color 0.2s",
        }}
        onClick={onDelete}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(220, 53, 69, 1)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(220, 53, 69, 0.8)";
        }}
      >
        🗑️ 삭제하기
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
        🏠 마이룸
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

export default DrawItemLayout;
