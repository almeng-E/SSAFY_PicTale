import React from "react";
import { Link, useNavigate } from "react-router-dom";
import FocusLayout from "./core-layouts/FocusLayout";

// DrawSelect 섹션 전용 Props
type DrawSelectLayoutProps = {
  children: React.ReactNode;
  headerCenter?: React.ReactNode; // 필요시 헤더 중앙 오버라이드
  footerItems?: React.ReactNode[]; // 필요시 푸터 오버라이드
};

function DrawSelectLayout({
  children,
  headerCenter,
  footerItems,
}: DrawSelectLayoutProps) {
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

  // 마이룸으로 가는 버튼
  const headerRight = (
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
  );

  return (
    <FocusLayout
      headerLeft={headerLeft}
      headerCenter={headerCenter}
      headerRight={headerRight}
      footerItems={footerItems}
    >
      {children}
    </FocusLayout>
  );
}

export default DrawSelectLayout;
