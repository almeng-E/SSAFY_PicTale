// components/modals/NewsModal.tsx
import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import styles from "../../styles/CommentsModal.module.css";
import { CaptionAlarm, H3, Subtitle2 } from "../atoms/Typography";
import FriendChoiceButton from "../atoms/FriendChoiceButton";
import { useNotification } from "../../contexts/NotificationProvider";
import { useNoticesContext } from "../../contexts/NoticesContext";
import { FollowsService } from "../../services/follows.service"; // ✅ follow API 사용

interface NewsModalProps {
  isOpen: boolean;
  onClose: () => void;
  token?: string;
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

  // 닉네임 추출 유틸
  const extractNickname = (noticeText: string): string | null => {
    const match = noticeText.match(/^(.*?)님이 /);
    return match ? match[1] : null;
  };

  // 모달 열릴 때마다 알림 fetch
  useEffect(() => {
    if (isOpen) {
      fetchNotices(token);
    }
  }, [isOpen, token, fetchNotices]);

  // 모달 닫힐 때 에러 초기화
  useEffect(() => {
    if (!isOpen && error) {
      clearError();
    }
  }, [isOpen, error, clearError]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleFriendAccept = async (noticeId: number, noticeText: string) => {
    const nickname = extractNickname(noticeText);
    if (!nickname) {
      addNotification("닉네임을 확인할 수 없어 요청을 처리하지 못했습니다.");
      return;
    }

    try {
      await FollowsService.follow(nickname); // ✅ follow API
      await removeNotice(noticeId, token);   // ✅ 삭제 API까지 호출
      addNotification(`${nickname}님을 친구로 추가했습니다.`);
    } catch {
      addNotification("친구 요청 수락에 실패했습니다.");
    }
  };

const handleFriendDecline = async (noticeId: number, noticeText: string) => {
  const nickname = extractNickname(noticeText);
  try {
    await removeNotice(noticeId, token);   // ✅ 삭제 API까지 호출
    addNotification(`${nickname ?? "사용자"}님의 친구 요청을 거절했습니다.`);
  } catch {
    addNotification("친구 요청 거절에 실패했습니다.");
  }
};


  if (!isOpen) return null;

  const modalRoot = document.getElementById("modal-root");
  if (!modalRoot) return null;

  return createPortal(
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        {/* 헤더 */}
        <div className={styles.header}>
          <H3>소식함</H3>
          <button className={styles.backBtn} onClick={onClose}>
            <Subtitle2>×</Subtitle2>
          </button>
        </div>

        {/* 알림 목록 */}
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
                {/* 알림 텍스트 + 시간 */}
                <div className={styles.newsContent}>
                  <CaptionAlarm align="left">{notice.noticeText}</CaptionAlarm>
                  <CaptionAlarm className={styles.timeStamp}>
                    {formatTime(notice.noticeTime)}
                  </CaptionAlarm>
                </div>

                {/* 액션 버튼 */}
                <div className={styles.newsActions}>
                  {isFriendRequest(notice.noticeText) && (
                    <div className={styles.friendActions}>
                      <FriendChoiceButton
                        label={
                          <>
                            친구<br />할래요!
                          </>
                        }
                        onClick={() =>
                          handleFriendAccept(notice.noticeId, notice.noticeText)
                        }
                      />
                      <FriendChoiceButton
                        label={
                          <>
                            다음에<br />할래요!
                          </>
                        }
                        onClick={() =>
                          handleFriendDecline(notice.noticeId, notice.noticeText)
                        }
                      />
                    </div>
                  )}

                  <button
                    className={styles.removeBtn}
                    onClick={() => { removeNotice(notice.noticeId, token); }}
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
    modalRoot
  );
};

export default NewsModal;
