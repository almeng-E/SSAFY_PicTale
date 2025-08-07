import React from "react";
import { useNavigate } from "react-router-dom";
import "./WordCard.css";

interface WordCardProps {
  text: string; // 카드 하단에 표시될 텍스트
  image?: string; // 이미지 URL (선택사항)
  onClick?: () => void; // 클릭 핸들러 (선택사항)
  linkTo?: string; // 이동할 경로 (선택사항)
  size?: number; // 카드 크기 (px)
}

const WordCard: React.FC<WordCardProps> = ({
  text,
  image,
  onClick,
  linkTo,
  size = 120,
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
      className="word-card"
      onClick={handleClick}
      style={{
        width: `${size}px`,
      }}
    >
      {/* 이미지 영역 */}
      <div
        className="word-card__image"
        style={{
          width: `${size}px`,
          height: `${size}px`,
        }}
      >
        {image ? (
          <img
            src={image}
            alt={text}
            className="word-card__img"
            onError={(e) => {
              console.error(`❌ 이미지 로딩 실패: ${image}`);
              // 실패한 이미지 요소 숨기기
              e.currentTarget.style.display = "none";
            }}
            onLoad={() => {
              console.log(`✅ 이미지 로딩 성공: ${image}`);
            }}
          />
        ) : (
          // 기본 보라색 플레이스홀더
          <div className="word-card__placeholder">
            <span className="word-card__plus">+</span>
          </div>
        )}
      </div>

      {/* 텍스트 영역 */}
      <div className="word-card__text">{text}</div>
    </div>
  );
};

export default WordCard;
