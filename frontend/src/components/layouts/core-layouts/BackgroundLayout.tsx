import React from "react";
import styles from "./BackgroundLayout.module.css";

interface BackgroundLayoutProps {
  children: React.ReactNode;
  backgroundImage?: string;
  backgroundColor?: string;
  overlay?: boolean;
  overlayOpacity?: number;

  // 투명 헤더 슬롯
  headerLeft?: React.ReactNode;
  headerCenter?: React.ReactNode; // ✅ 중앙 고정 제목
  headerRight?: React.ReactNode;

  // 투명 푸터 슬롯
  footerLeft?: React.ReactNode;
  footerRight?: React.ReactNode;

  maxWidth?: number | string; // 기본 1200
}

const BackgroundLayout: React.FC<BackgroundLayoutProps> = ({
  children,
  backgroundImage,
  backgroundColor = "transparent",
  overlay = false,
  overlayOpacity = 0,
  headerLeft,
  headerCenter,
  headerRight,
  footerLeft,
  footerRight,
  maxWidth = 1200,
}) => {
  const backgroundStyle: React.CSSProperties = {
    backgroundColor,
    ...(backgroundImage && { backgroundImage: `url(${backgroundImage})` }),
  };

  const overlayStyle: React.CSSProperties = overlay
    ? { backgroundColor: `rgba(255, 255, 255, ${overlayOpacity})` }
    : {};

  return (
    <div className={styles.backgroundLayout} style={backgroundStyle}>
      {overlay && <div className={styles.overlay} style={overlayStyle} />}

      {(headerLeft || headerCenter || headerRight) && (
        <header className={styles.header}>
          <div className={styles.headerInner} style={{ maxWidth }}>
            <div className={styles.headerLeft}>{headerLeft}</div>

            {/* ✅ 화면 진짜 정중앙 고정 */}
            <div className={styles.headerCenterWrapper}>
              <div className={styles.headerCenter}>{headerCenter}</div>
            </div>

            <div className={styles.headerRight}>{headerRight}</div>
          </div>
        </header>
      )}

      <div className={styles.content}>
        <main className={styles.container} style={{ maxWidth }}>
          {children}
        </main>
      </div>

      {(footerLeft || footerRight) && (
        <footer className={styles.footer}>
          <div className={styles.footerInner} style={{ maxWidth }}>
            <div className={styles.footerLeft}>{footerLeft}</div>
            <div className={styles.footerRight}>{footerRight}</div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default BackgroundLayout;
