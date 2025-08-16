import React, { useState } from "react";
import { createPortal } from "react-dom";
import styles from "../../styles/CommentsModal.module.css";
import { CaptionAlarm, H3, Subtitle2 } from "../atoms/Typography";
import FriendChoiceButton from "../atoms/FriendChoiceButton";
import { useNotification } from "../../contexts/NotificationProvider";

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
  const { addNotification } = useNotification();

  return createPortal(
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <H3>소식함</H3>
          <button className={styles.backBtn} onClick={onClose}>
            <Subtitle2>×</Subtitle2>
          </button>
        </div>

        <div className={styles.newsContainer}>
          {newsList.length === 0 ? (
            <div className={styles.emptyState}>
              <CaptionAlarm>새 소식이 없습니다.</CaptionAlarm>
            </div>
          ) : (
            newsList.map(news => (
              <div className={styles.newsItem} key={news.id}>
                <div className={styles.newsContent}>
                  <CaptionAlarm align="left">{news.message}</CaptionAlarm>
                </div>
                
                <div className={styles.newsActions}>
                  {news.type === "friend" && (
                    <div className={styles.friendActions}>
                      <FriendChoiceButton 
                        label={<>친구<br />할래요!</>}
                        onClick={() => addNotification("친구 수락")} 
                      />
                      <FriendChoiceButton 
                        label={<>다음에<br />할래요!</>}
                        onClick={() => removeItem(news.id)} 
                      />
                    </div>
                  )}
                  
                  <button 
                    className={styles.removeBtn} 
                    onClick={() => removeItem(news.id)}
                  >
                    <CaptionAlarm>×</CaptionAlarm>
                  </button>
                </div>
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