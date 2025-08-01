// src/components/layouts/FocusLayout.tsx
// import { Link } from 'react-router-dom';
import styles from './FocusLayout.module.css';

// 슬롯 기반 Props 타입 정의 (사이드바 제외)
type FocusLayoutProps = {
  children: React.ReactNode;
  // Header 슬롯들
  headerLeft?: React.ReactNode;
  headerCenter?: React.ReactNode;
  headerRight?: React.ReactNode;
  // Footer 슬롯들
  footerItems?: React.ReactNode[];
};

function FocusLayout({ 
  children,
  headerLeft,
  headerCenter = "Focus App", // 기본값
  headerRight,
  footerItems = ["집중", "모드", "레이아웃", "입니다"] // 기본값
}: FocusLayoutProps) {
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
          {headerRight || null}
        </div>
      </header>

      {/* Content 영역 - 사이드바 없이 전체 너비 */}
      <div className={styles.main}>
        <div className={styles.content}>
          {children}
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

export default FocusLayout;
