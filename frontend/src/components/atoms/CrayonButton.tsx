import React from "react";
import "./CrayonButton.css";
import type { DrawingColor } from "../../contexts/DrawingContext";

interface CrayonButtonProps {
  icon: string; // SVG 아이콘 경로
  color: DrawingColor; // 색상 정보
  isSelected?: boolean; // 선택된 상태
  onClick?: (color: DrawingColor) => void;
  size?: number; // 버튼 높이 (px) - 가로는 자동으로 3배
}

const CrayonButton: React.FC<CrayonButtonProps> = ({
  icon,
  color,
  isSelected = false,
  onClick,
  size = 60,
}) => {
  const handleClick = () => {
    if (onClick) {
      onClick(color);
    }
  };

  return (
    <button
      className={`crayon-button ${isSelected ? "selected" : ""}`}
      style={{
        width: `${size * 3}px`, // 가로는 세로의 3배
        height: `${size}px`, // 세로는 size 그대로
      }}
      onClick={handleClick}
    >
      <img src={icon} alt={`${color} 크레용`} className="crayon-button-icon" />
    </button>
  );
};

export default CrayonButton;
