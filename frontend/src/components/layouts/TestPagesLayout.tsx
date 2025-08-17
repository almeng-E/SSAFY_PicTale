// src/components/layouts/TestPagesLayout.tsx
import React from "react";
import { Link } from "react-router-dom";
import BaseLayout from "./core-layouts/BaseLayout";

// TestPages 섹션 전용 Props (BaseLayout을 확장)
type TestPagesLayoutProps = {
  children: React.ReactNode;
  pageTitle?: string; // 헤더 중앙에 표시될 제목
  // 필요시 오버라이드할 수 있는 헤더 슬롯들
  headerLeft?: React.ReactNode;
  headerRight?: React.ReactNode; // 커스텀하고 싶으면 전달, 아니면 기본값 사용
  // 사이드바와 푸터도 오버라이드 가능
  leftSidebar?: React.ReactNode;
  rightSidebar?: React.ReactNode;
  footerItems?: React.ReactNode[];
};

function TestPagesLayout({
  children,
  pageTitle,
  headerLeft,
  headerRight, // 커스텀 전달되면 사용, 아니면 기본 네비게이션
  leftSidebar,
  rightSidebar,
  footerItems,
}: TestPagesLayoutProps) {
  // 헤더 중앙
  const headerCenter = pageTitle || "🧪 테스트 페이지";

  // 섹션 공통 기본 네비게이션 (headerRight가 없으면 사용)
  const defaultHeaderRight = (
    <div style={{ display: "flex", gap: "0.5rem" }}>
      <Link
        to="/test-page/home"
        style={{
          color: "white",
          padding: "0.4rem 0.8rem",
          borderRadius: "4px",
          background: "rgba(255,255,255,0.1)",
          textDecoration: "none",
        }}
      >
        홈
      </Link>
      <Link
        to="/test-page/focus"
        style={{
          color: "white",
          padding: "0.4rem 0.8rem",
          borderRadius: "4px",
          background: "rgba(255,255,255,0.1)",
          textDecoration: "none",
        }}
      >
        집중
      </Link>
      <Link
        to="/test-page/center"
        style={{
          color: "white",
          padding: "0.4rem 0.8rem",
          borderRadius: "4px",
          background: "rgba(255,255,255,0.1)",
          textDecoration: "none",
        }}
      >
        중앙
      </Link>
      <Link
        to="/test-page/blank"
        style={{
          color: "white",
          padding: "0.4rem 0.8rem",
          borderRadius: "4px",
          background: "rgba(255,255,255,0.1)",
          textDecoration: "none",
        }}
      >
        빈페이지
      </Link>
    </div>
  );

  return (
    <BaseLayout
      headerLeft={headerLeft}
      headerCenter={headerCenter}
      headerRight={headerRight || defaultHeaderRight} // 커스텀이 없으면 기본값
      leftSidebar={leftSidebar}
      rightSidebar={rightSidebar}
      footerItems={footerItems}
    >
      {children}
    </BaseLayout>
  );
}

export default TestPagesLayout;
