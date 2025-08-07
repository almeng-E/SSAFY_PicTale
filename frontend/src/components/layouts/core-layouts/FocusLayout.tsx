// src/components/layouts/FocusLayout.tsx
// import { Link } from 'react-router-dom';
import styles from "./FocusLayout.module.css";
import typoStyles from "../../../styles/Typography.module.css";

// 슬롯 기반 Props 타입 정의 (사이드바 제외)
type FocusLayoutProps = {
  children: React.ReactNode;
  // Header 슬롯들
  headerLeft?: React.ReactNode;
  headerCenter?: React.ReactNode;
  headerRight?: React.ReactNode;
  // Footer 슬롯들
  footerItems?: React.ReactNode[];
  hideFooter?: boolean; // 새로 추가: footer 숨김 옵션 (기본값: false)
};

function FocusLayout({
  children,
  headerLeft,
  headerCenter = "Focus App", // 기본값
  headerRight,
  footerItems = ["집중", "모드", "레이아웃", "입니다"], // 기본값
  hideFooter = false, // 기본값: footer 표시
}: FocusLayoutProps) {
  return (
    <div className={styles.container}>
      {/* Header 영역 - 슬롯 기반 */}
      <header className={styles.header}>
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
        <div className={styles.content}>{children}</div>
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

export default FocusLayout;
