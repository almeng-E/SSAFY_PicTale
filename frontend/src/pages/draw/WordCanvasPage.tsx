import React from "react";
import { useLocation } from "react-router-dom";
import CanvasLayout from "../../components/layouts/CanvasLayout";

const WordCanvasPage: React.FC = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const word = searchParams.get("word") || "단어";

  return (
    <CanvasLayout pageTitle={`${word} 그리기`}>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>"{word}" 그리기 캔버스</h1>
        <p>주어진 단어를 자유롭게 그려보세요!</p>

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
          <p style={{ color: "#666" }}>여기에 "{word}"를 그려주세요</p>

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
            <ul
              style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
            >
              <li>HTML5 Canvas 또는 SVG 드로잉</li>
              <li>브러시 도구 (펜, 연필, 마커)</li>
              <li>색상 선택기</li>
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
            💡 힌트: "{word}"와 관련된 것을 자유롭게 그려보세요!
          </p>
        </div>
      </div>
    </CanvasLayout>
  );
};

export default WordCanvasPage;
