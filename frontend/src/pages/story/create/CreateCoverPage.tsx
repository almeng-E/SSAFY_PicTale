import React from "react";
import CreateCoverLayout from "../../../components/layouts/StoryCreateCoverLayout";
import { DrawingProvider } from "../../../contexts/DrawingContext";
import { useDrawing } from "../../../hooks/useDrawing";

// 내부 컴포넌트 (Context를 사용)
const CreateCoverContent: React.FC = () => {
  const { selectedColor, selectedTool, brushSize } = useDrawing();

  // 도구 이름 한글화
  const getToolLabel = (tool: string | null) => {
    switch (tool) {
      case "brushSize":
        return "붓 크기";
      case "fillCanvas":
        return "채우기";
      case "eraser":
        return "지우개";
      case "delete":
        return "삭제하기";
      default:
        return "선택 안됨";
    }
  };

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>표지 그리기</h1>
      <p>그림책의 멋진 표지를 그려보세요!</p>

      {/* 현재 선택된 상태 표시 */}
      <div
        style={{
          marginBottom: "1rem",
          padding: "1rem",
          backgroundColor: "#f0f0f0",
          borderRadius: "8px",
          display: "inline-block",
        }}
      >
        <div style={{ marginBottom: "0.5rem" }}>
          <strong>현재 색상: </strong>
          <span
            style={{
              color: selectedColor === "rainbow" ? "#ff6b6b" : selectedColor,
              fontWeight: "bold",
            }}
          >
            {selectedColor.toUpperCase()}
          </span>
        </div>

        <div style={{ marginBottom: "0.5rem" }}>
          <strong>선택된 도구: </strong>
          <span style={{ fontWeight: "bold", color: "#007bff" }}>
            {getToolLabel(selectedTool)}
          </span>
        </div>

        <div>
          <strong>브러시 크기: </strong>
          <span style={{ fontWeight: "bold" }}>{brushSize}px</span>
        </div>
      </div>

      <div
        style={{
          marginTop: "2rem",
          padding: "2rem",
          border: "2px solid #007bff",
          borderRadius: "12px",
          backgroundColor: "#f8f9fa",
          minHeight: "400px",
        }}
      >
        <h2 style={{ color: "#007bff", marginBottom: "1rem" }}>
          🎨 그리기 영역
        </h2>
        <p style={{ color: "#666" }}>여기에 멋진 표지를 그려주세요</p>

        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
            backgroundColor: "white",
          }}
        >
          <p>TODO: 캔버스 그리기 기능 구현</p>
          <p>
            선택된 색상 "<strong>{selectedColor}</strong>"와 도구 "
            <strong>{getToolLabel(selectedTool)}</strong>"로 그리기
          </p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>HTML5 Canvas 또는 SVG 드로잉</li>
            <li>브러시 도구 (펜, 연필, 마커)</li>
            <li>색상 선택기 ✅ (크레용 버튼으로 구현됨)</li>
            <li>도구 선택기 ✅ (도구 버튼으로 구현됨)</li>
            <li>선 굵기 조절</li>
            <li>지우개 도구</li>
            <li>실행 취소/다시 실행</li>
            <li>캔버스 클리어</li>
            <li>그림 저장하기</li>
          </ul>
        </div>
      </div>

      <div
        style={{
          marginTop: "1rem",
          padding: "1rem",
          backgroundColor: "#e7f3ff",
          borderRadius: "8px",
        }}
      >
        <p style={{ margin: 0, color: "#0066cc" }}>
          💡 힌트: 책 제목과 관련된 멋진 그림을 그려보세요!
        </p>
      </div>
    </div>
  );
};

const CreateCoverPage: React.FC = () => {
  return (
    <DrawingProvider>
      <CreateCoverLayout pageTitle="표지 그리기">
        <CreateCoverContent />
      </CreateCoverLayout>
    </DrawingProvider>
  );
};

export default CreateCoverPage;
