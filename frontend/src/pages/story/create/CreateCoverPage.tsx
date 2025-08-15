import React, { useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import CanvasLayout from "../../../components/layouts/DrawCanvasLayout";
import { DrawingProvider } from "../../../contexts/DrawingContext";
import { useDrawing } from "../../../hooks/useDrawing";
import { ReactSketchCanvas } from "react-sketch-canvas";
import CanvasBgUrl from "../../../assets/backgrounds/ui/CanvasBg.svg?url";
import { StoryService } from "../../../services/story.service";

// 내부 컴포넌트 (Context를 사용)
const CreateCoverContent: React.FC<{ bookId: string; taleId?: number }> = ({
  bookId,
  taleId,
}) => {
  const {
    selectedColor,
    selectedTool,
    strokeWidth,
    eraserWidth,
    canvasRef,
    currentRandomColor,
  } = useDrawing();

  // Context의 selectedTool로 모드 판단
  const eraseMode = selectedTool === "eraser";

  // 저장 기능 함수 - 표지용
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveDrawing = async () => {
    if (isSaving) return;
    if (!canvasRef.current) {
      alert("캔버스를 찾을 수 없습니다.");
      return;
    }

    try {
      setIsSaving(true);
      // PNG 형식으로 이미지 데이터 내보내기
      const dataURL = await canvasRef.current.exportImage("png");

      // 서버 업로드 또는 로컬 다운로드
      const blob = await (await fetch(dataURL)).blob();
      if (taleId) {
        await StoryService.uploadTaleCover(taleId, blob);
        alert("표지가 업로드되었습니다! 완료 페이지로 이동합니다.");
        // TODO: 완료 페이지로 라우팅이 있다면 연결
      } else {
        // taleId가 없는 경우 fallback: 로컬 다운로드
        const link = document.createElement("a");
        link.download = `book_${bookId}_cover_${new Date().getTime()}.png`;
        link.href = dataURL;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        alert(`책 표지가 성공적으로 저장되었습니다!`);
      }
    } catch (error) {
      console.error("이미지 저장 중 오류 발생:", error);
      alert("이미지 저장 중 오류가 발생했습니다.");
    } finally {
      setIsSaving(false);
    }
  };

  // Drawing Context의 색상을 실제 색상값으로 매핑
  const getActualColor = (color: string) => {
    const colorMap: { [key: string]: string } = {
      black: "#000000",
      red: "#e74c3c",
      orange: "#f39c12",
      yellow: "#f1c40f",
      green: "#2ecc71",
      blue: "#3498db",
      purple: "#9b59b6",
      rainbow: currentRandomColor, // 현재 랜덤 색상 사용
    };
    return colorMap[color] || color;
  };

  return (
    <div style={{ textAlign: "center" }}>
      {/* 상태 표시 */}
      <div
        style={{
          marginBottom: "0.75rem",
          padding: "0.75rem",
          backgroundColor: "rgba(255, 255, 255, 0.3)",
          borderRadius: "6px",
          border: "1px solid rgba(0,0,0,0.06)",
          display: "flex",
          gap: "1rem",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {/* 선택 상태 표시 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            fontSize: "16px",
            color: "#666",
          }}
        >
          <span
            style={{
              display: "inline-block",
              minWidth: "100px",
              textAlign: "start",
            }}
          >
            모드: {eraseMode ? "지우기" : "그리기"}
          </span>
          <span
            style={{
              display: "inline-block",
              minWidth: "120px",
              textAlign: "start",
            }}
          >
            색상:{" "}
            <span
              style={{
                color: getActualColor(selectedColor),
                fontWeight: "bold",
                display: "inline-block",
                minWidth: "70px",
              }}
            >
              {selectedColor.toUpperCase()}
            </span>
          </span>
          <span
            style={{
              display: "inline-block",
              minWidth: "100px",
              textAlign: "start",
            }}
          >
            크기: {eraseMode ? eraserWidth : strokeWidth}px
          </span>
        </div>

        {/* 저장 버튼 */}
        <button
          onClick={handleSaveDrawing}
          disabled={isSaving}
          style={{
            padding: "0.6rem 1.2rem",
            backgroundColor: "rgba(0,123,255,0.12)",
            color: "#007bff",
            border: "1px solid rgba(0,123,255,0.25)",
            borderRadius: "6px",
            cursor: isSaving ? "not-allowed" : "pointer",
            opacity: isSaving ? 0.6 : 1,
            fontSize: "15px",
            fontWeight: 600,
            boxShadow: "none",
            transition:
              "background-color 0.2s ease, border-color 0.2s ease, transform 0.1s ease",
            marginLeft: "1rem",
          }}
          onMouseOver={(e) => {
            if (isSaving) return;
            e.currentTarget.style.backgroundColor = "rgba(0,123,255,0.22)";
            e.currentTarget.style.borderColor = "rgba(0,123,255,0.35)";
            e.currentTarget.style.transform = "translateY(-0.5px)";
          }}
          onMouseOut={(e) => {
            if (isSaving) return;
            e.currentTarget.style.backgroundColor = "rgba(0,123,255,0.12)";
            e.currentTarget.style.borderColor = "rgba(0,123,255,0.25)";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          {isSaving ? "⏳ 표지 저장 중..." : "💾 표지 저장하기"}
        </button>
      </div>

      {/* 메인 캔버스 영역 */}
      <div
        style={{
          padding: "1rem",
          // border: "2px solid #007bff",
          borderRadius: "12px",
          backgroundColor: "transparent",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* 절대 포지션 배경 레이어 (캔버스 뒤) */}
        <img
          src={CanvasBgUrl}
          alt="Canvas background"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: "100%",
            height: "100%",
            objectFit: "contain",
            objectPosition: "center",
            zIndex: 0,
            pointerEvents: "none",
            borderRadius: "12px",
          }}
        />

        {/* 전경 콘텐츠 (헤더/캔버스)를 위로 올림) */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              border: "2px solid #ddd",
              borderRadius: "8px",
              overflow: "hidden",
              backgroundColor: "white",
              display: "inline-block",
            }}
          >
            <ReactSketchCanvas
              ref={canvasRef}
              width="600px"
              height="400px"
              strokeWidth={strokeWidth}
              strokeColor={getActualColor(selectedColor)}
              eraserWidth={eraserWidth}
              canvasColor="white"
              style={{
                border: "none",
              }}
            />
          </div>

          <div
            style={{
              marginTop: "1rem",
              fontSize: "0.9rem",
              color: "#666",
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

const CreateCoverPage: React.FC = () => {
  // URL에서 bookId를 가져오거나 임시로 "new" 사용
  const { bookId } = useParams<{ bookId: string }>();
  const [searchParams] = useSearchParams();
  const currentBookId = bookId || "new";
  const taleIdParam = searchParams.get("taleId");
  const taleId = taleIdParam ? parseInt(taleIdParam) : undefined;

  return (
    <DrawingProvider>
      <CanvasLayout pageTitle="표지 그리기">
        <CreateCoverContent bookId={currentBookId} taleId={taleId} />
      </CanvasLayout>
    </DrawingProvider>
  );
};

export default CreateCoverPage;
