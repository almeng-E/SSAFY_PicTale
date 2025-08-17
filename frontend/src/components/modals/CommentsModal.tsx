// components/modals/PraiseStickerModal.tsx
import React, { useState, useRef, useCallback } from "react";
import styles from "../../styles/CommentsModal.module.css";
import { H3, Subtitle2 } from "../atoms/Typography";
import {
  CommentsService,
  type StickerDto,
} from "../../services/comments.service";
import { useNotification } from "../../contexts/NotificationProvider";

interface Position {
  x: number;
  y: number;
}

interface Sticker {
  id: string;
  imageUrl: string;
  name?: string;
}

interface PlacedSticker extends Sticker {
  position: Position;
  tempId: string;
}

interface PraiseStickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookId: string;
  stickerBoardImageUrl?: string;
  stickers?: StickerDto[];
}

// props.stickers가 전달되지 않으면 최소한의 기본값 유지
const FALLBACK_STICKERS: Sticker[] = [
  { id: "1", imageUrl: "/assets/stickers/heart.png" },
  { id: "2", imageUrl: "/assets/stickers/star.png" },
];

const PraiseStickerModal: React.FC<PraiseStickerModalProps> = ({
  isOpen,
  onClose,
  bookId,
  stickerBoardImageUrl,
  stickers: stickerDtoList,
}) => {
  const { addNotification } = useNotification();
  const [currentView, setCurrentView] = useState<"board" | "selection">(
    "board"
  );
  const [placedStickers, setPlacedStickers] = useState<PlacedSticker[]>([]);
  const [selectedSticker, setSelectedSticker] = useState<Sticker | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState<Position>({ x: 0, y: 0 });
  const stickerBoardRef = useRef<HTMLDivElement>(null);

  // 사용 가능한 스티커 목록 (props 기준으로 구성)
  const availableStickers: Sticker[] =
    stickerDtoList && stickerDtoList.length > 0
      ? stickerDtoList.map((s) => ({
          id: String(s.stickerId),
          imageUrl: s.stickerImage,
        }))
      : FALLBACK_STICKERS;

  // 스티커판으로 이동
  const goToStickerSelection = () => {
    setCurrentView("selection");
  };

  // 스티커 선택 후 돌아가기
  const selectStickerAndReturn = (sticker: Sticker) => {
    setSelectedSticker(sticker);
    setCurrentView("board");
  };

  // 스티커 배치
  const handleBoardClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!selectedSticker || !stickerBoardRef.current) return;

      const rect = stickerBoardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const newSticker: PlacedSticker = {
        ...selectedSticker,
        position: { x, y },
        tempId: `temp-${Date.now()}-${Math.random()}`,
      };

      setPlacedStickers((prev) => [...prev, newSticker]);
      setSelectedSticker(null);
    },
    [selectedSticker]
  );

  // 스티커 드래그 시작
  const handleStickerMouseDown = (
    e: React.MouseEvent,
    sticker: PlacedSticker
  ) => {
    e.stopPropagation();
    if (!stickerBoardRef.current) return;

    const rect = stickerBoardRef.current.getBoundingClientRect();
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - rect.left - sticker.position.x,
      y: e.clientY - rect.top - sticker.position.y,
    });
    setSelectedSticker(sticker);
  };

  // 스티커 드래그
  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging || !selectedSticker || !stickerBoardRef.current) return;

      const rect = stickerBoardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - dragOffset.x;
      const y = e.clientY - rect.top - dragOffset.y;

      setPlacedStickers((prev) =>
        prev.map((s) =>
          s === selectedSticker
            ? {
                ...s,
                position: {
                  x: Math.max(0, Math.min(x, rect.width - 60)),
                  y: Math.max(0, Math.min(y, rect.height - 60)),
                },
              }
            : s
        )
      );
    },
    [isDragging, selectedSticker, dragOffset]
  );

  // 드래그 종료
  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setSelectedSticker(null);
    setDragOffset({ x: 0, y: 0 });
  }, []);

  // 이벤트 리스너 등록/해제
  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // 완료 버튼 - 백엔드에 스티커 정보 전송
  const handleComplete = async () => {
    if (placedStickers.length === 0) {
      addNotification("스티커를 먼저 붙여주세요!");
      return;
    }

    try {
      // 여러 스티커를 한 번에 /reactions 로 전송 (배열 형태)
      const taleIdNum = parseInt(bookId);
      const payload: {
        taleId: number;
        stickerId: number[];
        x: number[];
        y: number[];
      } = {
        taleId: taleIdNum,
        stickerId: placedStickers.map((s) => Number(s.id)),
        x: placedStickers.map((s) => Math.round(s.position.x)),
        y: placedStickers.map((s) => Math.round(s.position.y)),
      };
      await CommentsService.addReaction(payload as unknown as never);
      // 모든 반응 전송 후, 배경 이미지를 최신으로 한 번만 새로고침 (UI에 즉시 반영)
      try {
        const latestUrl = await CommentsService.getReactionBackground(
          taleIdNum
        );
        if (stickerBoardRef.current && latestUrl) {
          const bustUrl = `${latestUrl}${
            latestUrl.includes("?") ? "&" : "?"
          }t=${Date.now()}`;
          stickerBoardRef.current.style.backgroundImage = `url(${bustUrl})`;
        }
      } catch {
        /* no-op */
      }
      addNotification("칭찬 스티커가 성공적으로 붙여졌습니다!");
      onClose();
    } catch (error) {
      console.error("스티커 저장 오류:", error);
      addNotification("스티커 저장 중 오류가 발생했습니다.");
    }
  };

  const handleClose = () => {
    setCurrentView("board");
    setPlacedStickers([]);
    setSelectedSticker(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        {currentView === "board" ? (
          // 칭찬 스티커판 뷰
          <>
            <div className={styles.header}>
              <H3>친구 칭찬하기</H3>
              <button className={styles.backBtn} onClick={handleClose}>
                <Subtitle2>×</Subtitle2>
              </button>
            </div>

            <div
              ref={stickerBoardRef}
              className={styles.stickerBoard}
              onClick={handleBoardClick}
              style={{
                backgroundImage: stickerBoardImageUrl
                  ? `url(${stickerBoardImageUrl})`
                  : "none",
                backgroundColor: stickerBoardImageUrl
                  ? "transparent"
                  : "#f0e6ff",
                cursor: selectedSticker ? "crosshair" : "default",
              }}
            >
              {placedStickers.map((sticker) => (
                <img
                  key={sticker.tempId}
                  src={sticker.imageUrl}
                  alt={sticker.name}
                  className={styles.placedSticker}
                  style={{
                    left: sticker.position.x,
                    top: sticker.position.y,
                    cursor: isDragging ? "grabbing" : "grab",
                  }}
                  onMouseDown={(e) => handleStickerMouseDown(e, sticker)}
                  draggable={false}
                />
              ))}

              {selectedSticker && (
                <div className={styles.instruction}>스티커를 붙여보세요!</div>
              )}
            </div>

            <div className={styles.actions}>
              <button
                className={styles.stickerSelectionBtn}
                onClick={goToStickerSelection}
                disabled={placedStickers.length >= 3}
              >
                <H3>스티커 고르기</H3>
              </button>
              <button
                className={styles.completeBtn}
                onClick={handleComplete}
                disabled={placedStickers.length === 0}
              >
                <H3>완료</H3>
              </button>
            </div>
          </>
        ) : (
          // 스티커 선택 뷰
          <>
            <div className={styles.header}>
              <H3>칭찬 스티커판</H3>
              <button
                className={styles.backBtn}
                onClick={() => setCurrentView("board")}
              >
                <Subtitle2>X</Subtitle2>
              </button>
            </div>

            <div className={styles.stickerGrid}>
              {availableStickers.map((sticker) => (
                <button
                  key={sticker.id}
                  className={styles.stickerItem}
                  onClick={() => selectStickerAndReturn(sticker)}
                >
                  <img src={sticker.imageUrl} alt={sticker.name} />
                  {/* <span>{sticker.name}</span> */}
                </button>
              ))}
            </div>

            <div className={styles.actions}>
              <button
                className={styles.stickerBtn}
                onClick={() => setCurrentView("board")}
              >
                <H3>스티커 붙이기</H3>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PraiseStickerModal;
