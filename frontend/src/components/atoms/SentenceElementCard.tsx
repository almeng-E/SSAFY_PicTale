import React from "react";
import "./SentenceElementCard.css";

interface SentenceElementCardProps {
  text: string; // 단어 텍스트
  image?: string; // 이미지 URL (선택사항)
  userDrawnImage?: string | null; // 사용자가 그린 이미지
  size?: "small" | "medium"; // 카드 크기
  wordType?: "character" | "object" | "emotion" | "action" | "normal"; // 단어 타입
  onClick?: (e?: React.MouseEvent) => void; // 클릭 핸들러 (선택사항)
}

const SentenceElementCard: React.FC<SentenceElementCardProps> = ({
  text,
  image,
  userDrawnImage,
  size = "small",
  wordType = "normal",
  onClick,
}) => {
  // 표시할 이미지 결정: 사용자 이미지 > 기본 이미지
  const displayImage = userDrawnImage || image;

  // 크기별 스타일 (크기 증가)
  const sizeStyles = {
    small: {
      height: "40px", // 32px -> 40px로 증가
      imageSize: "32px", // 24px -> 32px로 증가
      fontSize: "0.8rem", // 0.75rem -> 0.8rem로 증가
      padding: "6px 10px", // 패딩 증가
      gap: "8px", // 6px -> 8px로 증가
    },
    medium: {
      height: "48px", // 40px -> 48px로 증가
      imageSize: "40px", // 32px -> 40px로 증가
      fontSize: "0.9rem", // 0.85rem -> 0.9rem로 증가
      padding: "8px 14px", // 패딩 증가
      gap: "10px", // 8px -> 10px로 증가
    },
  };

  const currentSize = sizeStyles[size];

  return (
    <div
      className={`sentence-element-card sentence-element-card--${wordType}`}
      onClick={(e) => onClick?.(e)}
      style={{
        height: currentSize.height,
        padding: currentSize.padding,
        gap: currentSize.gap,
        fontSize: currentSize.fontSize,
      }}
    >
      {/* 이미지 영역 */}
      <div
        className="sentence-element-card__image"
        style={{
          width: currentSize.imageSize,
          height: currentSize.imageSize,
        }}
      >
        <img
          src={displayImage}
          alt={text}
          className="sentence-element-card__img"
          onError={(e) => {
            console.error(`❌ 이미지 로딩 실패: ${displayImage}`);
            e.currentTarget.style.display = "none";
          }}
        />
      </div>

      {/* 텍스트 영역 */}
      <span className="sentence-element-card__text">{text}</span>
    </div>
  );
};

export default SentenceElementCard;
