// src/components/layouts/BaseLayout.tsx
// import { Link } from 'react-router-dom';
import styles from "./BaseLayout.module.css";
import typoStyles from "../../../styles/Typography.module.css";

// 슬롯 기반 Props 타입 정의
type BaseLayoutProps = {
  children: React.ReactNode;
  // Header 슬롯들
  headerLeft?: React.ReactNode;
  headerCenter?: React.ReactNode;
  headerRight?: React.ReactNode;
  // Sidebar 슬롯들
  leftSidebar?: React.ReactNode;
  rightSidebar?: React.ReactNode;
  // Footer 슬롯들
  footerItems?: React.ReactNode[];
  hideFooter?: boolean; // 새로 추가: footer 숨김 옵션 (기본값: false)
};

function BaseLayout({
  children,
  headerLeft,
  headerCenter = "My App", // 기본값
  headerRight,
  leftSidebar,
  rightSidebar,
  footerItems = ["기본", "푸터", "버튼", "입니다"], // 기본값
  hideFooter = false, // 기본값: footer 표시
}: BaseLayoutProps) {
  return (
    <div className={styles.container}>
      {/* Header 영역 - 슬롯 기반 */}
      <header id="base-header-root" className={styles.header}>
        <div className={styles.headerButton}>{headerLeft || "메뉴"}</div>
        <div
          className={`${styles.headerLocation} ${typoStyles.typography} ${typoStyles.label}`}
        >
          {headerCenter}
        </div>
        <div className={styles.headerNav}>{headerRight || null}</div>
      </header>

      {/* Content 영역 - footer 유무에 따라 비율 조정 */}
      <div
        className={`${styles.main} ${hideFooter ? styles.mainExpanded : ""}`}
      >
        {/* Left Sidebar - 슬롯 */}
        <div className={styles.leftSidebar}>
          <div className={styles.sidebarContent}>{leftSidebar}</div>
        </div>

        {/* Main Content - 6 */}
        <div className={styles.content}>{children}</div>

        {/* Right Sidebar - 슬롯 */}
        <div className={styles.rightSidebar}>
          <div className={styles.sidebarContent}>{rightSidebar}</div>
        </div>
      </div>

      {/* Control Bar (Footer) 영역 - hideFooter가 false일 때만 표시 */}
      {!hideFooter && (
        <footer className={styles.controlBar}>
          {Array.isArray(footerItems)
            ? footerItems.map((item, index) => (
                <div key={index} className={styles.controlItem}>
                  {item}
                </div>
              ))
            : footerItems}
        </footer>
      )}
    </div>
  );
}

export default BaseLayout;
