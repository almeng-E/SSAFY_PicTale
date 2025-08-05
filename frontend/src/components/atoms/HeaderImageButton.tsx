import React from "react";
import "./HeaderImageButton.css";

interface HeaderImageButtonProps {
  icon: string; // SVG 아이콘 경로 (필수)
  alt: string; // 접근성을 위한 alt 텍스트
  onClick?: () => void; // 클릭 핸들러
  variant?: "back" | "home" | "delete" | "default"; // 버튼 타입
  size?: number; // 버튼 크기 (px)
  href?: string; // Link로 사용할 때의 경로
}

const HeaderImageButton: React.FC<HeaderImageButtonProps> = ({
  icon,
  alt,
  onClick,
  variant = "default",
  size = 80,
  href,
}) => {
  const buttonContent = (
    <>
      <img
        src={icon}
        alt={alt}
        className="header-image-button__icon"
        style={{
          width: `${size}px`,
          height: `${size}px`,
        }}
      />
    </>
  );

  const buttonProps = {
    className: `header-image-button header-image-button--${variant}`,
    title: alt, // 툴팁
  };

  // Link로 사용하는 경우
  if (href) {
    return (
      <a {...buttonProps} href={href} style={{ textDecoration: "none" }}>
        {buttonContent}
      </a>
    );
  }

  // 일반 button으로 사용하는 경우
  return (
    <button {...buttonProps} onClick={onClick}>
      {buttonContent}
    </button>
  );
};

export default HeaderImageButton;
