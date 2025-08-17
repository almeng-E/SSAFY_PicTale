import React from "react";
import { useNavigate } from "react-router-dom";
import "./CategoryCard.css";

interface CategoryCardProps {
  id: string; // 고유 식별자
  label: string; // 카드 하단 라벨
  backgroundColor?: string; // 배경색 (선택사항)
  image?: string; // 이미지 URL (선택사항)
  placeholder?: string; // 플레이스홀더 텍스트/이모지 (선택사항)
  linkTo?: string; // 이동할 경로 (선택사항)
  onClick?: () => void; // 클릭 핸들러 (선택사항)
  size?: "small" | "medium" | "large"; // 카드 크기
  variant?: "default" | "rounded" | "square"; // 카드 스타일
  cardStyle?: React.CSSProperties; // 개별 카드 크기/여백 오버라이드 (선택)
  imageHeight?: number; // 이미지 영역 높이 오버라이드(px)
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  id,
  label,
  backgroundColor = "#f0f0f0",
  image,
  placeholder = "🖼️",
  linkTo,
  onClick,
  size = "medium",
  variant = "default",
  cardStyle,
  imageHeight,
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    // linkTo가 있으면 페이지 이동
    if (linkTo) {
      navigate(linkTo);
    }

    // onClick 핸들러가 있으면 실행
    if (onClick) {
      onClick();
    }
  };

  return (
    <div
      className={`category-card category-card--${size} category-card--${variant}`}
      onClick={handleClick}
      style={cardStyle}
      data-id={id}
    >
      {/* 이미지 영역 */}
      <div
        className="category-card__image"
        style={{
          backgroundColor,
          ...(imageHeight ? { height: imageHeight } : {}),
        }}
      >
        {image ? (
          <img src={image} alt={label} className="category-card__img" />
        ) : (
          <span className="category-card__placeholder">{placeholder}</span>
        )}
      </div>

      {/* 라벨 버튼 */}
      <div className="category-card__button">
        <span className="category-card__label">{label}</span>
      </div>
    </div>
  );
};

export default CategoryCard;
