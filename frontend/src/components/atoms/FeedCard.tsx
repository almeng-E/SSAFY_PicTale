import React from "react";
import styles from "./FeedCard.module.css";

interface FeedCardProps {
  imageUrl: string;
  title: string;
  date: string;
  author: string;
  bookId?: number; // 내부 네비게이션 제거. 필요시 상위에서 Link로 감싸거나 onClick 전달
  onClick?: () => void;
  width?: number;
  height?: number;
}

const FeedCard: React.FC<FeedCardProps> = ({
  imageUrl,
  title,
  date,
  author,
  onClick,
  width,
  height,
}) => {
  const handleClick = () => {
    if (onClick) onClick();
  };

  return (
    <div
      className={styles.FeedCard}
      onClick={handleClick}
      tabIndex={0}
      role="button"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleClick();
      }}
      style={{ cursor: "pointer" }}
    >
      <img
        src={imageUrl}
        alt={title}
        className={styles.FeedCardImage}
        style={{
          width: "100%",
          height: height ? `${height}px` : "25vh",
          objectFit: "cover",
        }}
      />
      <div className={styles.FeedCardInfo}>
        <div className={styles.FeedCardTitle}>{title}</div>
        <div className={styles.FeedCardMeta}>
          <span className={styles.FeedCardAuthor}>{author}</span>
          <span>{date}</span>
        </div>
      </div>
    </div>
  );
};

export default FeedCard;
