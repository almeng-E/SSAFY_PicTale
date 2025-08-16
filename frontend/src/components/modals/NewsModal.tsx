// components/NewsModal.tsx - Provider 버전
import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import styles from "../../styles/CommentsModal.module.css";
import { CaptionAlarm, H3, Subtitle2 } from "../atoms/Typography";
import FriendChoiceButton from "../atoms/FriendChoiceButton";
import { useNotification } from "../../contexts/NotificationProvider";
import { useNoticesContext } from "../../contexts/NoticesContext";

interface NewsModalProps {
  isOpen: boolean;
  onClose: () => void;
  token?: string; // 선택적으로 토큰 전달
}

const NewsModal: React.FC<NewsModalProps> = ({ isOpen, onClose, token }) => {
  const { addNotification } = useNotification();
  const {
    notices,
    loading,
    error,
    fetchNotices,
    removeNotice,
    clearError,
    isFriendRequest,
    formatTime,
  } = useNoticesContext();

  // 모달이 열릴 때마다 API 호출
  useEffect(() => {
    if (isOpen) {
      fetchNotices(token);
    }
  }, [isOpen, token, fetchNotices]);

  // 모달이 닫힐 때 에러 클리어
  useEffect(() => {
    if (!isOpen && error) {
      clearError();
    }
  }, [isOpen, error, clearError]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  // 친구 수락 기능 주석 처리
  // const handleFriendAccept = (noticeId: number, noticeText: string) => {
  //   addNotification("친구 수락");
  //   removeNotice(noticeId);
  // };

  if (!isOpen) return null;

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
          {loading ? (
            <div className={styles.emptyState}>
              <CaptionAlarm>알림을 불러오는 중...</CaptionAlarm>
            </div>
          ) : error ? (
            <div className={styles.emptyState}>
              <CaptionAlarm>{error}</CaptionAlarm>
              <button onClick={() => fetchNotices(token)}>다시 시도</button>
            </div>
          ) : notices.length === 0 ? (
            <div className={styles.emptyState}>
              <CaptionAlarm>새 소식이 없습니다.</CaptionAlarm>
            </div>
          ) : (
            notices.map((notice) => (
              <div className={styles.newsItem} key={notice.noticeId}>
                <div className={styles.newsContent}>
                  <CaptionAlarm align="center">{notice.noticeText}</CaptionAlarm>
                  <div className={styles.timeStamp}>
                    <CaptionAlarm>{formatTime(notice.noticeTime)}</CaptionAlarm>
                  </div>
                </div>

                <div className={styles.newsActions}>
                  {/* 친구 수락 버튼 주석 처리 */}
                  
                  <button
                    className={styles.removeBtn}
                    onClick={() => removeNotice(notice.noticeId)}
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
