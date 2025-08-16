import React, { useEffect, useState } from "react";
import Modal from "./Modal";
import styles from "../../styles/ReportModal.module.css";

// 아이콘 임포트
import BtnParentMode from "../../assets/icons/Btn_ParentMode.svg";

// 컴포넌트 임포트
import TextButton from "../../components/atoms/TextButton";
import { H1Modal, TitleS } from "../atoms/Typography";

import api from "../../config/axiosInstance";

import { useNotification } from "../../contexts/NotificationProvider";

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  taleId: string | number;
}

type ReportReason =
  | "무서워요"
  | "나쁜말이 있어요"
  | "기분이 나빠요"
  | "이상한 그림이에요"
  | "따라하면 위험해요"
  | "다른 이유가 있어요";

const reportReasons: { value: ReportReason; label: string }[] = [
  { value: "무서워요", label: "무서워요" },
  { value: "나쁜말이 있어요", label: "나쁜말이 있어요" },
  { value: "기분이 나빠요", label: "기분이 나빠요" },
  { value: "이상한 그림이에요", label: "이상한 그림이에요" },
  { value: "따라하면 위험해요", label: "따라하면 위험해요" },
  { value: "다른 이유가 있어요", label: "다른 이유가 있어요" },
];

type ServerReason = { reportContentId: number; reportContent: string };

const ReportModal: React.FC<ReportModalProps> = ({ isOpen, onClose, taleId }) => {
  const [selectedReason, setSelectedReason] = useState<ReportReason | null>(null);
  const [selectedParentReason, setSelectedParentReason] = useState<string>("");
  const [additionalComment, setAdditionalComment] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showParentMode, setShowParentMode] = useState(false);
  const [showReasonSelector, setShowReasonSelector] = useState(false);
  
  const [serverReasons, setServerReasons] = useState<ServerReason[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loadingReasons, setLoadingReasons] = useState(false);
  const {addNotification} = useNotification();

  useEffect(() => {
    if (!isOpen) return;
    let mounted = true;
    setLoadingReasons(true);
    setLoadError(null);

    api
      .get<any[]>("/report-contents")
      .then((res) => {
        if (!mounted) return;
        const normalized: ServerReason[] = (res.data || [])
          .map((r) => ({
            reportContentId:
              r.reportContentId ?? r.report_content_id ?? r.id ?? null,
            reportContent:
              r.reportContent ??
              r.report_content_name ??
              r.reportContentName ??
              r.name ??
              "",
          }))
          .filter((r) => r.reportContentId && r.reportContent);
        setServerReasons(normalized);
      })
      .catch(() => {
        if (!mounted) return;
        setLoadError("신고 사유를 불러오지 못했습니다. (기타로 접수됩니다)");
      })
      .finally(() => {
        if (!mounted) return;
        setLoadingReasons(false);
      });

    return () => {
      mounted = false;
    };
  }, [isOpen]);

  const handleReasonChange = (reason: ReportReason) => {
    setSelectedReason(reason);
  };

  const handleParentReasonSelect = (reason: string) => {
    setSelectedParentReason(reason);
    setShowReasonSelector(false);
  };

  const resolveReportContentId = (labelOrKey: string): number | null => {
    if (serverReasons.length) {
      const byText = serverReasons.find(
        (r) =>
          r.reportContent === labelOrKey ||
          r.reportContent.includes(labelOrKey) ||
          labelOrKey.includes(r.reportContent)
      );
      if (byText) return byText.reportContentId;
    }

    return null;
  };

  const handleSubmit = async () => {
    if (showParentMode) {
        if (!selectedParentReason.trim()) {
          addNotification("신고 사유를 선택해주세요.");
          return;
        }
    } else {
        if (!selectedReason) {
          addNotification("신고 사유를 선택해주세요.");
          return;
        }
    }

    // reportContentId 결정
    let reportContentId: number | null = null;
    if (showParentMode) {
      reportContentId =
        resolveReportContentId(selectedParentReason);
    } else {
      reportContentId =
        resolveReportContentId(selectedReason as string);
    }

    if (!reportContentId) {
      addNotification(loadError ?? "신고 사유를 해석할 수 없습니다.");
      return;
    }

    const reportText = showParentMode
    ? (additionalComment?.trim() || null)
    : (selectedReason as string);

    setIsSubmitting(true);
    try {
      await api.post("/reports", {
        taleId: Number(taleId),
        reportContentId,
        reportText,
      });

      addNotification("신고가 완료되었습니다.");
      handleClose();
    } catch (error) {
      console.error("신고 접수 오류:", error);
      addNotification("신고 접수 중 오류가 발생했습니다. 다시 시도해주세요.");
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
    setSelectedReason(null);
    setSelectedParentReason("");
    setAdditionalComment("");
  };

  if (!isOpen) return null;

  const parentReasons: { value: ReportReason; label: string }[] = [
    { value: "무서워요", label: "선정적이거나 폭력적인 내용" },
    { value: "나쁜말이 있어요", label: "욕설이나 비속어 포함" },
    { value: "기분이 나빠요", label: "아이에게 부적절한 내용" },
    { value: "이상한 그림이에요", label: "정신적 충격을 줄 수 있는 내용" },
    { value: "따라하면 위험해요", label: "모방하면 위험한 행동" },
    { value: "다른 이유가 있어요", label: "기타 부적절한 내용" },
  ];

  const currentReasons = showParentMode ? parentReasons : reportReasons;

  return (
    <Modal onClose={handleClose}>
      <div className={styles.modalContainer}>
        {/* 헤더 */}
        <div className={styles.header}>
          {!showParentMode && !showReasonSelector && (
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
              : "어른들에게 알려드릴 수 있어요."}
          </TitleS>

          {showParentMode ? (
            // ParentMode UI
            <div className={styles.parentModeContent}>
              {/* 신고목록 토글창 */}
              <div className={styles.reasonSelector}>
                <button
                  className={`${styles.reasonToggle} ${selectedParentReason ? styles.selected : ""}`}
                  onClick={() => setShowReasonSelector(true)}
                  disabled={isSubmitting || loadingReasons}
                >
                  {selectedParentReason || (loadingReasons ? "사유 불러오는 중..." : "신고 사유를 선택해주세요")}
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
                disabled={isSubmitting || (!!loadError && !serverReasons.length)}
              />
              {loadError && !serverReasons.length && (
                <div className={styles.errorMsg}>{loadError}</div>
              )}
            </div>
          ) : (
            // 기본 모달 UI (기존과 동일)
            <>
              <div className={styles.reasonList}>
                {currentReasons.map((reason) => (
                  <label
                    key={reason.value}
                    className={`${styles.reasonItem} ${selectedReason === reason.value ? styles.selected : ""}`}
                  >
                    <input
                      type="radio"
                      name="reportReason"
                      value={reason.value}
                      checked={selectedReason === reason.value}
                      onChange={() => handleReasonChange(reason.value)}
                      disabled={isSubmitting || loadingReasons}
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
                  disabled={isSubmitting || (!selectedReason && !showParentMode) || (!!loadError && !serverReasons.length)}
                />
                {loadError && !serverReasons.length && (
                  <div className={styles.errorMsg}>{loadError}</div>
                )}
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
                {(serverReasons.length ? serverReasons.map((sr) => sr.reportContent) : parentReasons.map((p) => p.label)).map((label) => (
                  <button
                    key={label}
                    className={`${styles.selectorItem} ${selectedParentReason === label ? styles.selected : ""}`}
                    onClick={() => handleParentReasonSelect(label)}
                    disabled={isSubmitting}
                  >
                    {label}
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