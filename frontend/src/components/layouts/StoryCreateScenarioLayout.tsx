import React from "react";
import { Link, useNavigate } from "react-router-dom";
import BaseLayout from "./core-layouts/BaseLayout";

// CreateScenario 섹션 전용 Props
type CreateScenarioLayoutProps = {
  children: React.ReactNode;
  // 필요시 오버라이드할 수 있는 다른 슬롯들
  leftSidebar?: React.ReactNode;
  rightSidebar?: React.ReactNode;
  footerItems?: React.ReactNode[];
};

function CreateScenarioLayout({
  children,
  leftSidebar,
  rightSidebar,
  footerItems,
}: CreateScenarioLayoutProps) {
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

  // 헤더 중앙 - 선택 대상
  const headerCenter = "시나리오 생성하기";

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

export default CreateScenarioLayout;
