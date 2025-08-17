import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CanvasLayout from "../../components/layouts/DrawCanvasLayout";
import { DrawingProvider } from "../../contexts/DrawingContext";
import { useDrawing } from "../../hooks/useDrawing.ts";
import { ReactSketchCanvas } from "react-sketch-canvas";
import SketchBookUrl from "../../assets/backgrounds/ui/SketchBook.svg?url";
import { WordsService } from "../../services/words.service";
import { useNotification } from "../../contexts/NotificationProvider.tsx";

// 내부 컴포넌트 (Context를 사용)
const WordCanvasContent: React.FC<{ word: string; wordId: string }> = ({
  word,
  wordId,
}) => {
  const navigate = useNavigate();
  const {
    selectedColor,
    selectedTool,
    strokeWidth,
    eraserWidth,
    canvasRef,
    currentRandomColor,
  } = useDrawing();
  const [isSaving, setIsSaving] = useState(false);
  const {addNotification} = useNotification();

  // Context의 selectedTool로 모드 판단
  const eraseMode = selectedTool === "eraser";

  // API 연동 저장 기능 함수
  const handleSaveDrawing = async () => {
    if (isSaving) return;
    if (!canvasRef.current) {
      addNotification("캔버스를 찾을 수 없습니다.");
      return;
    }

    try {
      setIsSaving(true);
      console.log("🎨 캔버스 저장 시작:", { wordId, word });

      // PNG 형식으로 이미지 데이터 내보내기
      const dataURL = await canvasRef.current.exportImage("png");
      console.log("📸 dataURL 생성:", {
        length: dataURL.length,
        prefix: dataURL.substring(0, 50),
        isPNG: dataURL.startsWith("data:image/png;base64,"),
      });

      // dataURL을 간단하게 Blob으로 변환 (브라우저 내장 변환 사용)
      const blob = await (await fetch(dataURL)).blob();

      console.log("🔄 Blob 생성:", {
        size: blob.size,
        type: blob.type,
        isEmpty: blob.size < 1000,
      });

      // 빈 이미지 체크
      if (blob.size < 1000) {
        const confirmSave = confirm(
          "그림이 비어있는 것 같습니다. 저장하시겠습니까?"
        );
        if (!confirmSave) return;
      }

      // 1) 기존 최신 이미지를 pop (삭제)해서 이전 이미지가 보이는 문제 방지
      try {
        await WordsService.popLatestWordImage(parseInt(wordId));
        console.log("🧹 기존 최신 이미지 pop 성공");
      } catch (e) {
        console.warn("기존 이미지 pop 중 문제 발생 (무시하고 진행):", e);
      }

      // 2) API를 통해 새 이미지 저장 (push)
      await WordsService.saveWordImage(parseInt(wordId), blob);

      addNotification(`"${word}" 그림이 성공적으로 저장되었습니다!`);

      // 페이지 복귀 후 빠른 부분 갱신을 위해 저장된 단어 ID 힌트 남김
      try {
        sessionStorage.setItem("pictale:lastSavedWordId", wordId);
      } catch {
        // no-op
      }

      // 저장 성공 시 이전 페이지로 돌아가기
      const referrer = document.referrer;
      if (referrer && referrer.includes("/story/select/")) {
        // Select 페이지에서 온 경우 navigate로 돌아가기 (상태 유지)
        navigate(-1);
      } else {
        // 그 외의 경우 기본 뒤로가기
        navigate(-1);
      }
    } catch (error) {
      console.error("이미지 저장 중 오류 발생:", error);
      if (error instanceof Error) {
        addNotification(`이미지 저장 실패: ${error.message}`);
      } else {
        addNotification("이미지 저장 중 오류가 발생했습니다.");
      }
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
      {/* 간소화된 캔버스 도구 툴바 */}
      <div
        style={{
          marginBottom: "0.75rem",
          padding: "0.75rem",
          backgroundColor: "rgba(255, 255, 255, 0.3)",
          borderRadius: "6px",
          border: "1px solid rgba(0,0,0,0.06)",
          display: "flex",
          gap: "0.5rem",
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
            fontSize: "15px",
            fontWeight: 600,
            boxShadow: "none",
            transition:
              "background-color 0.2s ease, border-color 0.2s ease, transform 0.1s ease",
            marginLeft: "1rem",
            opacity: isSaving ? 0.6 : 1,
            cursor: isSaving ? "not-allowed" : "pointer",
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
          {isSaving ? "⏳ 저장 중..." : "💾 그림 저장하기"}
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
          src={SketchBookUrl}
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
        <div style={{ position: "relative", zIndex: 1, paddingTop: "3rem" }}>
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

const WordCanvasPage: React.FC = () => {
  const { wordId } = useParams<{ wordId: string }>();
  const [word, setWord] = useState<string>("단어");

  useEffect(() => {
    if (wordId) {
      // wordId로 단어 정보 가져오기
      const fetchWordInfo = async () => {
        try {
          const wordDetail = await WordsService.getWordById(parseInt(wordId));
          setWord(wordDetail.word);
        } catch (error) {
          console.error("단어 정보를 가져올 수 없습니다:", error);
          setWord(`단어 ${wordId}`); // fallback
        }
      };
      fetchWordInfo();
    }
  }, [wordId]);

  return (
    <DrawingProvider>
      <CanvasLayout pageTitle={`"${word}" 그리기`}>
        <WordCanvasContent word={word} wordId={wordId || ""} />
      </CanvasLayout>
    </DrawingProvider>
  );
};

export default WordCanvasPage;
