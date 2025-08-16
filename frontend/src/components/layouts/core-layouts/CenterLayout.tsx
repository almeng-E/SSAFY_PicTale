import React from "react";
import styles from "./CenterLayout.module.css";
import typoStyles from "../../../styles/Typography.module.css";
import OnboardingBackground from "../../../assets/backgrounds/ui/OnboardingBackground.png";

// CenterLayout Props 타입 정의
type CenterLayoutProps = {
  leftSlot?: React.ReactNode;
  centerSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
  pageTitle?: React.ReactNode; // 페이지 타이틀 추가 (선택사항)
  hideSideSlots?: boolean; // 좌우 슬롯 숨김 (선택사항)
};

function CenterLayout({
  leftSlot,
  centerSlot,
  rightSlot,
  pageTitle,
  hideSideSlots = false,
}: CenterLayoutProps) {
  return (
    <div
      className={styles.container}
      style={{
        backgroundImage: `url(${OnboardingBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Left Slot - 1 */}
      {!hideSideSlots && (
        <div className={styles.leftSlot}>
          {leftSlot || <div className={styles.placeholder}>Left</div>}
        </div>
      )}

      {/* Center Slot - 2 */}
      <div className={styles.centerSlot}>
        {pageTitle ? (
          <div>
            <h1 className={`${typoStyles.typography} ${typoStyles.label}`}>
              {pageTitle}
            </h1>
            {centerSlot}
          </div>
        ) : (
          centerSlot || <div className={styles.placeholder}>Center</div>
        )}
      </div>

      {/* Right Slot - 1 */}
      {!hideSideSlots && (
        <div className={styles.rightSlot}>
          {rightSlot || <div className={styles.placeholder}>Right</div>}
        </div>
      )}
    </div>
  );
}

export default CenterLayout;
