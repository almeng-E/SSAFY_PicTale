import React from "react";
import styles from "./BackgroundLayout.module.css";
import typoStyles from "../../../styles/Typography.module.css";

interface BackgroundLayoutProps {
  children: React.ReactNode;
  backgroundImage?: string; // 배경 이미지 URL (선택사항)
  backgroundColor?: string; // 기본 배경색 (선택사항)
  overlay?: boolean; // 오버레이 사용 여부 (기본값: false)
  overlayOpacity?: number; // 오버레이 투명도 (0-1, 기본값: 0.1)
  pageTitle?: string; // 페이지 타이틀 추가 (선택사항)
}

const BackgroundLayout: React.FC<BackgroundLayoutProps> = ({
  children,
  backgroundImage,
  backgroundColor = "#667eea", // 체크용 기본 색상 (파란색)
  overlay = false,
  overlayOpacity = 0.1,
  pageTitle,
}) => {
  const backgroundStyle: React.CSSProperties = {
    backgroundColor,
    ...(backgroundImage && {
      backgroundImage: `url(${backgroundImage})`,
    }),
  };

  const overlayStyle: React.CSSProperties = overlay
    ? {
        backgroundColor: `rgba(255, 255, 255, ${overlayOpacity})`,
      }
    : {};

  return (
    <div className={styles.backgroundLayout} style={backgroundStyle}>
      {overlay && <div className={styles.overlay} style={overlayStyle} />}
      <div className={styles.content}>
        {pageTitle && (
          <div
            style={{
              position: "absolute",
              top: "2rem",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 10,
            }}
          >
            <h1 className={`${typoStyles.typography} ${typoStyles.label}`}>
              {pageTitle}
            </h1>
          </div>
        )}
        {children}
      </div>
    </div>
  );
};

export default BackgroundLayout;
