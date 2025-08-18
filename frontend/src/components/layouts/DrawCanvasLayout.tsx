import React from "react";
import BaseLayout from "./core-layouts/BaseLayout";
import { BackButton, HomeButton } from "../ui/HeaderButtons";
import CrayonButton from "../atoms/CrayonButton";
import ToolButton from "../atoms/DrawToolButton.tsx";
import { useDrawing } from "../../hooks/useDrawing.ts";
import type { DrawingColor, DrawingTool } from "../../contexts/DrawingContext";
import { Label } from "../atoms/Typography";

// 도구 버튼 아이콘들
import BlackButtonIcon from "../../assets/icons/Btn_CrayonBlack.svg";
import RedButtonIcon from "../../assets/icons/Btn_CrayonRed.svg";
import YellowButtonIcon from "../../assets/icons/Btn_CrayonYellow.svg";
import OrangeButtonIcon from "../../assets/icons/Btn_CrayonOrange.svg";
import GreenButtonIcon from "../../assets/icons/Btn_CrayonGreen.svg";
import BlueButtonIcon from "../../assets/icons/Btn_CrayonBlue.svg";
import PurpleButtonIcon from "../../assets/icons/Btn_CrayonPurple.svg";
import RainbowButtonIcon from "../../assets/icons/Btn_CrayonRainbow.svg";

// 도구 버튼 아이콘들
import BrushSizeIcon from "../../assets/icons/Btn_BrushSize.svg";
// import FillCanvasIcon from "../../assets/icons/Btn_FillCanvas.svg";
import EraserIcon from "../../assets/icons/Btn_Eraser.svg";
import DeleteIcon from "../../assets/icons/Btn_Delete.svg";

// BackgroundLayout을 사용하여 배경 설정
import BackgroundLayout from "./core-layouts/BackgroundLayout";
import BasicBg from "../../assets/backgrounds/ui/BasicBackground.png";

// Canvas 섹션 전용 Props
type CanvasLayoutProps = {
  children: React.ReactNode;
  pageTitle?: string; // 쿼리스트링에서 받아온 페이지 제목 (단어)
  // 필요시 오버라이드할 수 있는 다른 슬롯들
  rightSidebar?: React.ReactNode;
  // leftSidebar는 고정으로 크레용 버튼들을 사용
};

function CanvasLayout({
  children,
  pageTitle = "캔버스", // 기본값
  rightSidebar,
}: CanvasLayoutProps) {
  const {
    selectedColor,
    setSelectedColor,
    selectedTool,
    setSelectedTool,
    strokeWidth,
    setStrokeWidth,
    eraserWidth,
    setEraserWidth,
    handleUndo,
    handleRedo,
    handleClearCanvas,
    handleEraseMode,
    generateRandomColor,
  } = useDrawing();

  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 헤더 중앙 - 쿼리스트링에서 받은 페이지 제목
  const headerCenter = pageTitle;

  // 마이홈으로 가는 버튼
  const headerRight = <HomeButton label="마이홈" />;

  // 크레용 색상 선택 핸들러 - 항상 펜 모드로 변경
  const handleCrayonClick = (color: DrawingColor) => {
    setSelectedColor(color);
    setSelectedTool("brushSize"); // 펜 도구로 설정
    handleEraseMode(false); // 펜 모드로 변경

    // rainbow 색상일 때 랜덤 색상 생성
    if (color === "rainbow") {
      generateRandomColor();
    }
  };

  // 크레용 데이터 배열
  const crayonData = [
    { color: "black" as DrawingColor, icon: BlackButtonIcon },
    { color: "red" as DrawingColor, icon: RedButtonIcon },
    { color: "orange" as DrawingColor, icon: OrangeButtonIcon },
    { color: "yellow" as DrawingColor, icon: YellowButtonIcon },
    { color: "green" as DrawingColor, icon: GreenButtonIcon },
    { color: "blue" as DrawingColor, icon: BlueButtonIcon },
    { color: "purple" as DrawingColor, icon: PurpleButtonIcon },
    { color: "rainbow" as DrawingColor, icon: RainbowButtonIcon },
  ];

  // 도구 버튼 이벤트 핸들러들
  const handleToolClick = (tool: DrawingTool) => {
    switch (tool) {
      case "brushSize":
        setSelectedTool(tool);
        handleEraseMode(false);
        break;
      case "eraser":
        setSelectedTool(tool);
        handleEraseMode(true);
        break;
      case "delete":
        // 삭제하기는 즉시 실행, 상태 변경하지 않음
        handleClearCanvas();
        break;
      default:
        break;
    }
  };

  // 도구 버튼 데이터 배열 - 삭제하기는 즉시 실행으로 변경
  const toolData = [
    { tool: "brushSize" as DrawingTool, icon: BrushSizeIcon, label: "붓 크기" },
    { tool: "eraser" as DrawingTool, icon: EraserIcon, label: "지우개" },
    { tool: "delete" as DrawingTool, icon: DeleteIcon, label: "삭제하기" },
  ];

  // Left Sidebar - 크레용 버튼 8개를 세로로 배치
  const leftSidebar = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        width: "100%",
        justifyContent: "center",
        alignItems: "end",
        overflow: "hidden",
        paddingRight: "1rem",
      }}
    >
      {/* 크레용 버튼 8개 생성 */}
      {crayonData.map((crayon) => (
        <CrayonButton
          key={crayon.color}
          icon={crayon.icon}
          color={crayon.color}
          isSelected={selectedColor === crayon.color}
          onClick={handleCrayonClick}
          size={90} // 크레용 버튼 크기
        />
      ))}
    </div>
  );

  // Right Sidebar - 도구 버튼과 슬라이더들, 기능 버튼들
  const defaultRightSidebar = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
        gap: "1rem",
        padding: "1rem",
        overflow: "hidden",
      }}
    >
      {/* 도구 버튼들 */}
      {toolData.map((toolItem) => (
        <div key={toolItem.tool} style={{ textAlign: "center" }}>
          <ToolButton
            icon={toolItem.icon}
            tool={toolItem.tool}
            label={toolItem.label}
            isSelected={
              toolItem.tool !== "delete" && selectedTool === toolItem.tool
            }
            onClick={handleToolClick}
            size={80}
          />

          {/* 붓 크기 도구가 선택되었을 때 strokeWidth 슬라이더 */}
          {toolItem.tool === "brushSize" && selectedTool === "brushSize" && (
            <div style={{ marginTop: "0.5rem", width: "100%" }}>
              <input
                type="range"
                min="1"
                max="20"
                step="1"
                value={strokeWidth}
                onChange={(e) => setStrokeWidth(+e.target.value)}
                style={{ width: "80px" }}
              />
              <div
                style={{ fontSize: "12px", color: "#666", marginTop: "10px" }}
              >
                {strokeWidth}px
              </div>
            </div>
          )}

          {/* 지우개 도구가 선택되었을 때 eraserWidth 슬라이더 */}
          {toolItem.tool === "eraser" && selectedTool === "eraser" && (
            <div style={{ marginTop: "0.5rem", width: "100%" }}>
              <input
                type="range"
                min="1"
                max="30"
                step="1"
                value={eraserWidth}
                onChange={(e) => setEraserWidth(+e.target.value)}
                style={{ width: "80px" }}
              />
              <div
                style={{ fontSize: "12px", color: "#666", marginTop: "10px" }}
              >
                {eraserWidth}px
              </div>
            </div>
          )}
        </div>
      ))}

      {/* 기능 버튼들 */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          marginTop: "1rem",
        }}
      >
        <button
          onClick={handleUndo}
          style={{
            padding: "0.5rem",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "12px",
            minWidth: "80px",
          }}
        >
          ↶ 되돌리기
        </button>
        <button
          onClick={handleRedo}
          style={{
            padding: "0.5rem",
            backgroundColor: "#17a2b8",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "12px",
            minWidth: "80px",
          }}
        >
          ↷ 다시실행
        </button>
      </div>
    </div>
  );

  return (
    <BackgroundLayout backgroundImage={BasicBg}>
      <BaseLayout
        headerLeft={headerLeft}
        headerCenter={<Label>{headerCenter}</Label>}
        headerRight={headerRight}
        leftSidebar={leftSidebar}
        rightSidebar={rightSidebar || defaultRightSidebar} // props로 받은 것이 없으면 기본 도구 사이드바 사용
        hideFooter={true} // ✅ footer 숨김으로 설정
      >
        {children}
      </BaseLayout>
    </BackgroundLayout>
  );
}

export default CanvasLayout;
