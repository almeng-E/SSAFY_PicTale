import React from 'react';
import styles from './CenterLayout.module.css';

// CenterLayout Props 타입 정의
type CenterLayoutProps = {
  leftSlot?: React.ReactNode;
  centerSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
};

function CenterLayout({ 
  leftSlot,
  centerSlot,
  rightSlot
}: CenterLayoutProps) {
  return (
    <div className={styles.container}>
      {/* Left Slot - 1 */}
      <div className={styles.leftSlot}>
        {leftSlot || (
          <div className={styles.placeholder}>
            Left
          </div>
        )}
      </div>
      
      {/* Center Slot - 2 */}
      <div className={styles.centerSlot}>
        {centerSlot || (
          <div className={styles.placeholder}>
            Center
          </div>
        )}
      </div>
      
      {/* Right Slot - 1 */}
      <div className={styles.rightSlot}>
        {rightSlot || (
          <div className={styles.placeholder}>
            Right
          </div>
        )}
      </div>
    </div>
  );
}

export default CenterLayout;