import React from "react";
import { useNavigate } from "react-router-dom";
import "./NavArrowButton.css";

// SVG를 이미지 URL로 임포트하여 <img>로 렌더링합니다.
// 아이콘 경로: src/assets/icons/Btn_Next.svg, Btn_Previous.svg
import nextIconUrl from "../../assets/icons/Btn_Next.svg";
import prevIconUrl from "../../assets/icons/Btn_Previous.svg";

type Size = "sm" | "md" | "lg";

type Variant = "next" | "prev";

interface NavArrowButtonProps {
  to: string; // 이동할 경로
  variant: Variant; // next | prev
  size?: Size; // 버튼 크기
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  onClick?: () => void; // 내부 동작을 위한 클릭 핸들러 (있으면 이걸 우선 사용)
}

const NavArrowButton: React.FC<NavArrowButtonProps> = ({
  to,
  variant,
  size = "md",
  className,
  style,
  disabled = false,
  onClick,
}) => {
  const navigate = useNavigate();
  const iconUrl = variant === "next" ? nextIconUrl : prevIconUrl;

  const handleClick = () => {
    if (disabled) return;
    if (onClick) return onClick();
    navigate(to);
  };

  return (
    <button
      className={`nav-arrow-btn nav-arrow-btn--${size} ${className ?? ""}`}
      onClick={handleClick}
      style={style}
      disabled={disabled}
    >
      <img
        className="nav-arrow-btn__icon"
        src={iconUrl}
        alt={variant === "next" ? "Next" : "Previous"}
        draggable={false}
      />
    </button>
  );
};

export default NavArrowButton;
