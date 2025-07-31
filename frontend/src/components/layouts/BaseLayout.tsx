// src/components/layouts/BaseLayout.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import styles from './BaseLayout.module.css';

// 이 컴포넌트의 자식 요소들을 위한 타입을 정의합니다.
type BaseLayoutProps = {
  children: React.ReactNode;
};

function BaseLayout({ children }: BaseLayoutProps) {
  return (
    <div className={styles.container}>
      {/* Header 영역 */}
      <header className={styles.header}>
        <div className={styles.headerButton}>메뉴</div>
        <div className={styles.headerLocation}>My App</div>
        <nav className={styles.headerNav}>
          <Link to="/" className={styles.navLink}>홈</Link>
          <Link to="/about" className={styles.navLink}>소개</Link>
        </nav>
      </header>

      {/* Content 영역 - 1:6:1 비율로 분할 */}
      <div className={styles.main}>
        {/* Left Sidebar - 1 */}
        <div className={styles.leftSidebar}>
          <div className={styles.sidebarContent}>L</div>
        </div>
        
        {/* Main Content - 6 */}
        <div className={styles.content}>
          {children}
        </div>
        
        {/* Right Sidebar - 1 */}
        <div className={styles.rightSidebar}>
          <div className={styles.sidebarContent}>R</div>
        </div>
      </div>

      {/* Control Bar (Footer) 영역 */}
      <footer className={styles.controlBar}>
        <div className={styles.controlItem}>나는</div>
        <div className={styles.controlItem}>하단</div>
        <div className={styles.controlItem}>에</div>
        <div className={styles.controlItem}>배치됩니다.</div>
      </footer>
    </div>
  );
}

export default BaseLayout;