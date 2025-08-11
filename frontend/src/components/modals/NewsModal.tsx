import React, { useState } from "react";
import { createPortal } from "react-dom";
import styles from "./NewsModal.module.css";
import CloseIconButton from "../atoms/CloseIconButton";
import FriendChoiceButton from "../atoms/FriendChoiceButton";

const dummyNews = [
  { id: 1, message: "그림책 생성이 완료되었어요.", type: "create" },
  { id: 2, message: "OO님이 친구 신청을 보냈어요.", type: "friend" }
];

interface NewsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const NewsModal: React.FC<NewsModalProps> = ({ isOpen, onClose }) => {
  const [newsList, setNewsList] = useState(dummyNews);

  if (!isOpen) return null;

  const removeItem = (id: number) => setNewsList(list => list.filter(item => item.id !== id));
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return createPortal(
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.inboxContainer}>
        <div className={styles.closeButton}>
          <CloseIconButton onClick={onClose} size="large" />
        </div>
        <div className={styles.title}>소식함</div>
        <div className={styles.list}>
          {newsList.length === 0 ? (
            <div style={{ fontSize: 20, textAlign: "center" }}>새 소식이 없습니다.</div>
          ) : (
            newsList.map(news => (
              <div className={styles.newsItem} key={news.id}>
                <span
                  style={{
                    fontFamily: "'Cafe24 Ssurround', sans-serif",
                    fontWeight: 700,
                    fontSize: 22,
                    color: "#222",
                    flex: 1,
                  }}
                >
                  {news.message}
                </span>
                <button className={styles.itemCloseButton} onClick={() => removeItem(news.id)}>
                  <CloseIconButton size="small" />
                </button>
                {news.type === "friend" && (
                  <div style={{ display: "flex", gap: 8, marginLeft: 24 }}>
                    <FriendChoiceButton label="친구할래요" onClick={() => alert("친구 수락")} />
                    <FriendChoiceButton label="다음에할래요" onClick={() => removeItem(news.id)} />
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>,
    document.getElementById("modal-root") as HTMLElement
  );
};

export default NewsModal;
