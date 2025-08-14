import React from "react";
import { useNavigate } from "react-router-dom";
import "./WordCard.css";

interface WordCardProps {
  text: string; // 카드 하단에 표시될 텍스트
  image?: string; // 이미지 URL (선택사항)
  onClick?: () => void; // 클릭 핸들러 (선택사항)
  linkTo?: string; // 이동할 경로 (선택사항)
  size?: number; // 카드 크기 (px)
  // 사용자 이미지 관련 props 추가
  userDrawnImage?: string | null; // 사용자가 그린 이미지
  hasUserImage?: boolean; // 사용자 이미지 존재 여부
  // 삭제 모드 등 강조 표시
  
  highlight?: boolean;
}

const WordCard: React.FC<WordCardProps> = ({
  text,
  image,
  onClick,
  linkTo,
  size = 120,
  userDrawnImage,
  // hasUserImage,
  highlight = false,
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

  // 표시할 이미지 결정: 사용자 이미지 > 기본 이미지 > 플레이스홀더
  const displayImage = userDrawnImage || image;
  const showPlaceholder = !displayImage;

  // CSS 클래스 결정
  const cardClassName = `word-card ${
    !showPlaceholder ? "word-card--has-image" : ""
  }`;

  return (
    <div
      className={cardClassName}
      onClick={handleClick}
      style={{
        width: `${size}px`,
        outline: highlight ? "2px dashed #d9534f" : undefined,
        outlineOffset: highlight ? "4px" : undefined,
        borderRadius: highlight ? 8 : undefined,
      }}
    >
      {/* 이미지 영역 */}
      <div
        className="word-card__image"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          position: "relative",
        }}
      >
        {!showPlaceholder ? (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            <img
              src={displayImage}
              alt={text}
              className="word-card__img"
              onError={(e) => {
                console.error(`❌ 이미지 로딩 실패: ${displayImage}`);
                // 실패한 이미지 요소 숨기기
                e.currentTarget.style.display = "none";
              }}
              onLoad={() => {
                console.log(`✅ 이미지 로딩 성공: ${displayImage}`);
              }}
            />
            {/* 사용자가 그린 이미지인 경우 표시 */}
            {/* {hasUserImage && userDrawnImage && (
              <div
                className="word-card__user-badge"
                style={{
                  position: "absolute",
                  top: "4px",
                  right: "4px",
                  backgroundColor: "rgba(0, 123, 255, 0.9)",
                  color: "white",
                  borderRadius: "50%",
                  width: "20px",
                  height: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "10px",
                  fontWeight: "bold",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
                }}
              >
                ✓
              </div>
            )} */}
          </div>
        ) : (
          // 기본 보라색 플레이스홀더 (이미지 없음)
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
