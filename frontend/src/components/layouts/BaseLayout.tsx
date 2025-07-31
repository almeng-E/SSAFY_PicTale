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
      {/* Header 영역 */}
      <header className={styles.header}>
        <div className={styles.headerButton}>버튼</div>
        <div className={styles.headerLocation}>현재 위치</div>
        <div className={styles.headerButtons}>버튼들</div>
      </header>

      {/* Content 영역 */}
      <div className={styles.main}>
        {/* 이 부분이 페이지의 실제 내용이 렌더링될 곳입니다 (Vue의 <slot>) */}
        {children}
      </div>

      {/* Controll Bar (Footer) 영역 */}
      <footer className={styles.controlBar}>
        <div className={styles.controlItem}>컨트롤1</div>
        <div className={styles.controlItem}>컨트롤2</div>
        <div className={styles.controlItem}>컨트롤3</div>
      </footer>
    </div>
  );
}

export default BaseLayout;