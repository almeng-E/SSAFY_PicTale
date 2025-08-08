import React from "react";
import "./DrawToolButton.css";
import type { DrawingTool } from "../../contexts/DrawingContext";

interface DrawToolButtonProps {
  icon: string; // SVG 아이콘 경로
  tool: DrawingTool; // 도구 정보
  label: string; // 도구 이름
  isSelected?: boolean; // 선택된 상태
  onClick?: (tool: DrawingTool) => void;
  size?: number; // 버튼 크기 (px)
}

const DrawToolButton: React.FC<DrawToolButtonProps> = ({
  icon,
  tool,
  label,
  isSelected = false,
  onClick,
  size = 100,
}) => {
  const handleClick = () => {
    if (onClick) {
      onClick(tool);
    }
  };

  return (
    <button
      className={`tool-button ${isSelected ? "selected" : ""}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
      }}
      onClick={handleClick}
      title={label} // 툴팁으로 라벨 표시
    >
      <img src={icon} alt={label} className="tool-button-icon" />
    </button>
  );
};

export default DrawToolButton;
