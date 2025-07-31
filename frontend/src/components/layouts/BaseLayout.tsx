// src/components/layouts/BaseLayout.tsx
import { Link } from 'react-router-dom';
import styles from './BaseLayout.module.css';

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
};

function BaseLayout({ 
  children,
  headerLeft,
  headerCenter = "My App", // 기본값
  headerRight,
  leftSidebar,
  rightSidebar,
  footerItems = ["기본", "푸터", "버튼", "입니다"] // 기본값
}: BaseLayoutProps) {
  return (
    <div className={styles.container}>
      {/* Header 영역 - 슬롯 기반 */}
      <header className={styles.header}>
        <div className={styles.headerButton}>
          {headerLeft || "메뉴"}
        </div>
        <div className={styles.headerLocation}>
          {headerCenter}
        </div>
        <div className={styles.headerNav}>
          {headerRight || (
            <>
              <Link to="/" className={styles.navLink}>홈</Link>
              <Link to="/about" className={styles.navLink}>소개</Link>
            </>
          )}
        </div>
      </header>

      {/* Content 영역 - 1:6:1 비율로 분할 */}
      <div className={styles.main}>
        {/* Left Sidebar - 슬롯 */}
        <div className={styles.leftSidebar}>
          <div className={styles.sidebarContent}>
            {leftSidebar || "L"}
          </div>
        </div>
        
        {/* Main Content - 6 */}
        <div className={styles.content}>
          {children}
        </div>
        
        {/* Right Sidebar - 슬롯 */}
        <div className={styles.rightSidebar}>
          <div className={styles.sidebarContent}>
            {rightSidebar || "R"}
          </div>
        </div>
      </div>

      {/* Control Bar (Footer) 영역 - 슬롯 기반 */}
      <footer className={styles.controlBar}>
        {Array.isArray(footerItems) 
          ? footerItems.map((item, index) => (
              <div key={index} className={styles.controlItem}>
                {item}
              </div>
            ))
          : footerItems
        }
      </footer>
    </div>
  );
}

export default BaseLayout;
