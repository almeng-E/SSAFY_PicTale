import React from "react";
import BaseLayout from "./core-layouts/BaseLayout";
import { BackButton, HomeButton } from "../ui/HeaderButtons";
import { Label } from "../atoms/Typography";
import CrayonButton from "../atoms/CrayonButton";
import ToolButton from "../atoms/DrawToolButton.tsx";
import { useDrawing } from "../../hooks/useDrawing.ts";
import type { DrawingColor, DrawingTool } from "../../contexts/DrawingContext";

import RedButtonIcon from "../../assets/icons/Btn_CrayonRed.svg";
import YellowButtonIcon from "../../assets/icons/Btn_CrayonYellow.svg";
import OrangeButtonIcon from "../../assets/icons/Btn_CrayonOrange.svg";
import GreenButtonIcon from "../../assets/icons/Btn_CrayonGreen.svg";
import BlueButtonIcon from "../../assets/icons/Btn_CrayonBlue.svg";
import PurpleButtonIcon from "../../assets/icons/Btn_CrayonPurple.svg";
import RainbowButtonIcon from "../../assets/icons/Btn_CrayonRainbow.svg";

// 도구 버튼 아이콘들
import BrushSizeIcon from "../../assets/icons/Btn_BrushSize.svg";
import FillCanvasIcon from "../../assets/icons/Btn_FillCanvas.svg";
import EraserIcon from "../../assets/icons/Btn_Eraser.svg";
import DeleteIcon from "../../assets/icons/Btn_Delete.svg";

// CreateCover 섹션 전용 Props
type CreateCoverLayoutProps = {
  children: React.ReactNode;
  pageTitle?: string; // 헤더 중앙에 표시될 제목
  // 필요시 오버라이드할 수 있는 다른 슬롯들
  rightSidebar?: React.ReactNode;
  // leftSidebar는 고정으로 크레용 버튼들을 사용
};

function CreateCoverLayout({
  children,
  pageTitle = "표지 그리기", // 기본값
  rightSidebar,
}: CreateCoverLayoutProps) {
  const { selectedColor, setSelectedColor, selectedTool, setSelectedTool } =
    useDrawing();

  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 헤더 중앙
  const headerCenter = pageTitle;

  // 마이홈으로 가는 버튼
  const headerRight = <HomeButton label="마이홈" />;

  // 크레용 데이터 배열
  const crayonData = [
    { color: "red" as DrawingColor, icon: RedButtonIcon },
    { color: "orange" as DrawingColor, icon: OrangeButtonIcon },
    { color: "yellow" as DrawingColor, icon: YellowButtonIcon },
    { color: "green" as DrawingColor, icon: GreenButtonIcon },
    { color: "blue" as DrawingColor, icon: BlueButtonIcon },
    { color: "purple" as DrawingColor, icon: PurpleButtonIcon },
    { color: "rainbow" as DrawingColor, icon: RainbowButtonIcon },
  ];

  // 도구 버튼 데이터 배열
  const toolData = [
    { tool: "brushSize" as DrawingTool, icon: BrushSizeIcon, label: "붓 크기" },
    {
      tool: "fillCanvas" as DrawingTool,
      icon: FillCanvasIcon,
      label: "채우기",
    },
    { tool: "eraser" as DrawingTool, icon: EraserIcon, label: "지우개" },
    { tool: "delete" as DrawingTool, icon: DeleteIcon, label: "삭제하기" },
  ];

  // Left Sidebar - 크레용 버튼 7개를 세로로 배치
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
      }}
    >
      {/* 크레용 버튼 7개 생성 */}
      {crayonData.map((crayon) => (
        <CrayonButton
          key={crayon.color}
          icon={crayon.icon}
          color={crayon.color}
          isSelected={selectedColor === crayon.color}
          onClick={setSelectedColor}
          size={90}
        />
      ))}
    </div>
  );

  // Right Sidebar - 도구 버튼 4개를 세로로 배치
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
      {/* 도구 버튼 4개 생성 */}
      {toolData.map((toolItem) => (
        <ToolButton
          key={toolItem.tool}
          icon={toolItem.icon}
          tool={toolItem.tool}
          label={toolItem.label}
          isSelected={selectedTool === toolItem.tool}
          onClick={setSelectedTool}
          size={100}
        />
      ))}
    </div>
  );

  return (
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
  );
}

export default CreateCoverLayout;
