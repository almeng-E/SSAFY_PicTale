import React from "react";
import { useParams } from "react-router-dom";
import CanvasLayout from "../../components/layouts/DrawCanvasLayout";
import { DrawingProvider } from "../../contexts/DrawingContext";
import { useDrawing } from "../../hooks/useDrawing.ts";
import { ReactSketchCanvas } from "react-sketch-canvas";

// 내부 컴포넌트 (Context를 사용)
const WordCanvasContent: React.FC<{ word: string }> = ({ word }) => {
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

  // 저장 기능 함수  !! 나중에 수정해야함 !!
  const handleSaveDrawing = async () => {
    if (!canvasRef.current) {
      alert("캔버스를 찾을 수 없습니다.");
      return;
    }

    try {
      // PNG 형식으로 이미지 데이터 내보내기
      const dataURL = await canvasRef.current.exportImage("png");

      // 다운로드 링크 생성
      const link = document.createElement("a");
      link.download = `${word}_drawing_${new Date().getTime()}.png`;
      link.href = dataURL;

      // 다운로드 실행
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      alert(`"${word}" 그림이 성공적으로 저장되었습니다!`);
    } catch (error) {
      console.error("이미지 저장 중 오류 발생:", error);
      alert("이미지 저장 중 오류가 발생했습니다.");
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
    <div style={{ padding: "2rem", textAlign: "center" }}>
      {/* 간소화된 캔버스 도구 툴바 */}
      <div
        style={{
          marginBottom: "1rem",
          padding: "1rem",
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          border: "1px solid #ddd",
          display: "flex",
          gap: "1rem",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {/* 상태 표시 */}
        <div style={{ fontSize: "20px", color: "#666" }}>
          모드: {eraseMode ? "지우개" : "펜"} | 색상:{" "}
          <span
            style={{ color: getActualColor(selectedColor), fontWeight: "bold" }}
          >
            {selectedColor.toUpperCase()}
          </span>{" "}
          | 크기: {eraseMode ? eraserWidth : strokeWidth}px
        </div>

        {/* 저장 버튼 */}
        <button
          onClick={handleSaveDrawing}
          style={{
            padding: "0.8rem 1.5rem",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
            boxShadow: "0 2px 4px rgba(0,123,255,0.3)",
            transition: "all 0.2s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = "#0056b3";
            e.currentTarget.style.transform = "translateY(-1px)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = "#007bff";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          💾 그림 저장하기
        </button>
      </div>

      {/* 메인 캔버스 영역 */}
      <div
        style={{
          padding: "1rem",
          border: "2px solid #007bff",
          borderRadius: "12px",
          backgroundColor: "#f8f9fa",
        }}
      >
        <h2 style={{ color: "#007bff", marginBottom: "1rem" }}>
          🎨 "{word}" 그리기 영역
        </h2>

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
        >
          <p>
            💡 팁: 좌측 사이드바에서 색상과 도구를 선택하고, 위의 도구들로
            그리기를 조정하세요!
          </p>
        </div>
      </div>
    </div>
  );
};

const WordCanvasPage: React.FC = () => {
  const { wordId } = useParams<{ wordId: string }>();
  const word = wordId || "단어";

  return (
    <DrawingProvider>
      <CanvasLayout pageTitle={`"${word}" 그리기`}>
        <WordCanvasContent word={word} />
      </CanvasLayout>
    </DrawingProvider>
  );
};

export default WordCanvasPage;
