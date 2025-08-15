import React from "react";
import styles from "./FeedCard.module.css";

interface FeedCardProps {
  imageUrl: string;
  title: string;
  date: string;
  author: string;
  bookId: number;
}

const FeedCard: React.FC<FeedCardProps> = ({ imageUrl, title, date, author, bookId }) => {

  return (
    <div
      className={styles.FeedCard}
      tabIndex={0}
      role="button"

      style={{ cursor: "pointer" }}
    >
      <img src={imageUrl} alt={title} className={styles.FeedCardImage} 
      style={{ width: "100%", height: "25vh", objectFit: "cover" }} />
      <div className={styles.FeedCardInfo}>
        <div className={styles.FeedCardTitle}>{title}</div>
        <div className={styles.FeedCardMeta}>
          <span className={styles.FeedCardAuthor}>{author}</span>
          <span>{date.split('T')[0]}</span>
        </div>
      </div>
    </div>
  );
};

export default FeedCard;
