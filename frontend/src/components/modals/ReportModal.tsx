import React, { useState } from "react";
import Modal from "./Modal";
import styles from "../../styles/ReportModal.module.css";

// 아이콘 임포트
import BtnBack from "../../assets/icons/Btn_Back.svg";
import BtnParentMode from "../../assets/icons/Btn_ParentMode.svg";

// 컴포넌트 임포트
import TextButton from "../../components/atoms/TextButton";
import { H1Modal, TitleS } from "../atoms/Typography";

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  taleId: string;
}

type ReportReason = 
  | "inappropriate" 
  | "spam" 
  | "copyright" 
  | "violence" 
  | "dangerous" 
  | "other";

const reportReasons: { value: ReportReason; label: string }[] = [
  { value: "inappropriate", label: "부적절해요" },
  { value: "spam", label: "나쁜말이 있어요" },
  { value: "copyright", label: "기분이 나빠요" },
  { value: "violence", label: "이상한 그림이에요" },
  { value: "dangerous", label: "따라하면 위험해요" },
  { value: "other", label: "다른 이유가 있어요" }
];

const ReportModal: React.FC<ReportModalProps> = ({ isOpen, onClose, taleId }) => {
  const [selectedReason, setSelectedReason] = useState<ReportReason | null>(null);
  const [selectedParentReason, setSelectedParentReason] = useState<string>(""); // 보호자 모드용 선택된 항목
  const [additionalComment, setAdditionalComment] = useState<string>(""); // 보호자 모드용 추가 의견
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showParentMode, setShowParentMode] = useState(false);
  const [showReasonSelector, setShowReasonSelector] = useState(false); // 보호자 모드 선택 모달

  // API_BASE URL
  const API_BASE: string =
    (import.meta as any).env?.VITE_API_BASE_URL?.replace(/\/$/, "") || "";

  const handleReasonChange = (reason: ReportReason) => {
    setSelectedReason(reason);
  };

  // 보호자 모드용 신고항목 선택 핸들러
  const handleParentReasonSelect = (reason: string) => {
    setSelectedParentReason(reason);
    setShowReasonSelector(false); // 선택 후 모달 닫기
  };

  const handleSubmit = async () => {
    if (showParentMode) {
      if (!selectedParentReason.trim() && !additionalComment.trim()) return;
    } else {
      if (!selectedReason) return;
    }

    setIsSubmitting(true);
    try {
      // 신고 API 호출
      const response = await fetch(`${API_BASE}/api/v1/reports`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          taleId: taleId,
          reason: showParentMode ? selectedParentReason : selectedReason,
          additionalComment: showParentMode ? additionalComment : null,
          isParentReport: showParentMode,
          timestamp: new Date().toISOString()
        }),
      });

      if (response.ok) {
        // 신고 완료 후 모달 닫기
        handleClose();
      } else {
        throw new Error("신고 접수 실패");
      }
    } catch (error) {
      console.error("신고 접수 중 오류:", error);
      alert("신고 접수 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSelectedReason(null);
    setSelectedParentReason("");
    setAdditionalComment("");
    setIsSubmitting(false);
    setShowParentMode(false);
    setShowReasonSelector(false);
    onClose();
  };

  const handleParentModeClick = () => {
    setShowParentMode(true);
    setSelectedReason(null); // 보호자 모드로 전환시 선택 초기화
    setSelectedParentReason("");
    setAdditionalComment("");
  };

  const handleBackClick = () => {
    if (showReasonSelector) {
      setShowReasonSelector(false);
    } else if (showParentMode) {
      setShowParentMode(false);
      setSelectedReason(null);
      setSelectedParentReason("");
      setAdditionalComment("");
    } else {
      handleClose();
    }
  };

  // isOpen이 false면 아무것도 렌더링하지 않음
  if (!isOpen) return null;

  // 보호자 모드일 때의 신고 사유들
  const parentReasons: { value: ReportReason; label: string }[] = [
    { value: "inappropriate", label: "선정적이거나 폭력적인 내용" },
    { value: "spam", label: "욕설이나 비속어 포함" },
    { value: "copyright", label: "아이에게 부적절한 내용" },
    { value: "violence", label: "정신적 충격을 줄 수 있는 내용" },
    { value: "dangerous", label: "모방하면 위험한 행동" },
    { value: "other", label: "기타 부적절한 내용" }
  ];

  const currentReasons = showParentMode ? parentReasons : reportReasons;

  return (
    <Modal onClose={handleClose}>
      <div className={styles.modalContainer}>
        {/* 헤더 */}
        <div className={styles.header}>          
          {/* {!showParentMode && !showReasonSelector && (
            <button
              className={styles.parentModeButton}
              onClick={handleParentModeClick}
              disabled={isSubmitting}
            >
              <img src={BtnParentMode} alt="보호자 모드" width={82} height={112} />
            </button>
          )} */}
          {showParentMode ? (
            <button
            className={styles.parentModeButton}
            onClick={handleBackClick}
            >
              <img src={BtnBack} alt="뒤로가기" width={70} height={100} />
            </button>
          ): (
            <button
              className={styles.parentModeButton}
              onClick={handleParentModeClick}
              disabled={isSubmitting}
            >
              <img src={BtnParentMode} alt="보호자 모드" width={82} height={112} />
            </button>
          )}
        </div>

        {/* 컨텐츠 */}
        <div className={styles.content}>
          <H1Modal className={styles.title}>
            {showParentMode ? "보호자 신고" : "불편한 내용이 있었나요?"}
          </H1Modal>
          <TitleS className={styles.description}>
            {showParentMode 
              ? "자녀에게 부적절한 내용을 신고해주세요."
              : "어른들에게 알려드릴 수 있어요."
            }
          </TitleS>

          {showParentMode ? (
            // ParentMode UI
            <div className={styles.parentModeContent}>
              {/* 신고목록 토글창 */}
              <div className={styles.reasonSelector}>
                <button
                  className={`${styles.reasonToggle} ${selectedParentReason ? styles.selected : ""}`}
                  onClick={() => setShowReasonSelector(true)}
                  disabled={isSubmitting}
                >
                  {selectedParentReason || "신고 사유를 선택해주세요"}
                  <span className={styles.dropdownArrow}>▼</span>
                </button>
              </div>

              {/* 추가의견 텍스트창 */}
              <div className={styles.additionalCommentSection}>
                <label className={styles.commentLabel}>추가 의견 (선택사항)</label>
                <textarea
                  className={styles.commentTextarea}
                  value={additionalComment}
                  onChange={(e) => setAdditionalComment(e.target.value)}
                  placeholder="추가로 말씀하고 싶은 내용이 있으시면 적어주세요."
                  disabled={isSubmitting}
                  rows={4}
                />
              </div>

              <TextButton
                label={isSubmitting ? "접수 중..." : "완료"}
                onClick={handleSubmit}
              />
            </div>
          ) : (
            // 기본 모달 UI (기존과 동일)
            <>
              <div className={styles.reasonList}>
                {currentReasons.map((reason) => (
                  <label
                    key={reason.value}
                    className={`${styles.reasonItem} ${
                      selectedReason === reason.value ? styles.selected : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="reportReason"
                      value={reason.value}
                      checked={selectedReason === reason.value}
                      onChange={() => handleReasonChange(reason.value)}
                      disabled={isSubmitting}
                    />
                    <span className={styles.checkbox}></span>
                    <span className={styles.reasonText}>{reason.label}</span>
                  </label>
                ))}
              </div>

              <div className={styles.textButtonContainer}>
                <TextButton
                  label={isSubmitting ? "접수 중..." : "OK!"}
                  onClick={handleSubmit}
                />
              </div>
            </>
          )}
        </div>

        {/* ParentMode 신고사유 선택 모달 */}
        {showReasonSelector && (
          <div className={styles.reasonSelectorModal}>
            <div className={styles.reasonSelectorContent}>
              <h3 className={styles.selectorTitle}>신고 사유를 선택해주세요</h3>
              <div className={styles.selectorList}>
                {parentReasons.map((reason) => (
                  <button
                    key={reason.value}
                    className={`${styles.selectorItem} ${
                      selectedParentReason === reason.label ? styles.selected : ""
                    }`}
                    onClick={() => handleParentReasonSelect(reason.label)}
                    disabled={isSubmitting}
                  >
                    {reason.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default ReportModal;