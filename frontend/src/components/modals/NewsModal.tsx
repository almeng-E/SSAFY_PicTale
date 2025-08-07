import React, { useState } from "react";
import { createPortal } from "react-dom";
import styles from "./modals/NewsModal.module.css";
import CloseIconButton from "../atoms/CloseIconButton";
import FriendChoiceButton from "../atoms/FriendChoiceButton";

// 예시 더미 소식 데이터
const dummyNews = [
  { id: 1, message: "그림책 생성이 완료되었어요.", type: "create" },
  { id: 2, message: "OO님이 친구 신청을 보냈어요.", type: "friend" },
];

interface NewsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const NewsModal: React.FC<NewsModalProps> = ({ isOpen, onClose }) => {
  const [newsList, setNewsList] = useState(dummyNews);

  if (!isOpen) return null;

  // 소식 삭제
  const removeItem = (id: number) => {
    setNewsList((prev) => prev.filter((item) => item.id !== id));
  };

  // 오버레이 클릭 시 닫기
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  // 실제 내용
  const modalContent = (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.inboxContainer}>
        {/* 전체 닫기 버튼 */}
        <div className={styles.closeButton}>
          <CloseIconButton onClick={onClose} size="large" />
        </div>
        {/* 소식함 타이틀 */}
        <div className={styles.title}>소식함</div>
        {/* 소식 목록 */}
        <div className={styles.list}>
          {newsList.length === 0 ? (
            <div style={{ fontSize: 20, textAlign: "center" }}>새 소식이 없습니다.</div>
          ) : (
            newsList.map((news) => (
              <div className={styles.newsItem} key={news.id}>
                <span style={{
                  fontFamily: "'Cafe24 Ssurround', sans-serif",
                  fontWeight: 700,
                  fontSize: 22,
                  color: "#222",
                  flex: 1,
                }}>
                  {news.message}
                </span>
                {/* 아이템 닫기 버튼 */}
                <button className={styles.itemCloseButton} onClick={() => removeItem(news.id)}>
                  <CloseIconButton size="small" />
                </button>
                {/* 친구 요청이면 버튼 노출 */}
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
    </div>
  );

  // **modal-root**에 포털로 렌더링
  return createPortal(
    modalContent,
    document.getElementById("modal-root") as HTMLElement
  );
};

export default NewsModal;
