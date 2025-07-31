// src/components/layouts/BaseLayout.tsx
import React from 'react';
import styles from './BaseLayout.module.css';

// 이 컴포넌트의 자식 요소들을 위한 타입을 정의합니다.
type BaseLayoutProps = {
  children: React.ReactNode;
};

function BaseLayout({ children }: BaseLayoutProps) {
  return (
    <div className={styles.container}>
      {/* Header 영역 - 8x1 그리드에서 3개 섹션으로 분할 */}
      <header className={styles.header}>
        <div className={styles.headerButton}>버튼</div>
        <div className={styles.headerLocation}>현재 위치</div>
        <div className={styles.headerButtons}>버튼들</div>
      </header>

      {/* Left Sidebar - 1x6 그리드 */}
      <aside className={styles.leftSidebar}>
        L
      </aside>

      {/* Main Content 영역 - 6x6 그리드 */}
      <main className={styles.main}>
        {/* 이 부분이 페이지의 실제 내용이 렌더링될 곳입니다 (Vue의 <slot>) */}
        {children}
      </main>

      {/* Right Sidebar - 1x6 그리드 */}
      <aside className={styles.rightSidebar}>
        R
      </aside>

      {/* Bottom Navigation - 8x1 그리드 */}
      <footer className={styles.controlBar}>
        <div className={styles.controlItem}>컨트롤1</div>
        <div className={styles.controlItem}>컨트롤2</div>
        <div className={styles.controlItem}>컨트롤3</div>
        <div className={styles.controlItem}>컨트롤4</div>
        <div className={styles.controlItem}>컨트롤5</div>
      </footer>
    </div>
  );
}

export default BaseLayout;