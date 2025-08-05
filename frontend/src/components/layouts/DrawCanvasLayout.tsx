import React from "react";
import BaseLayout from "./core-layouts/BaseLayout";
import { BackButton, HomeButton } from "../ui/HeaderButtons";
import CrayonButton from "../atoms/CrayonButton";
import { useDrawing } from "../../contexts/DrawingContext";
import type { DrawingColor } from "../../contexts/DrawingContext";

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
  const { selectedColor, setSelectedColor } = useDrawing();

  // 뒤로가기 버튼
  const headerLeft = <BackButton />;

  // 헤더 중앙 - 쿼리스트링에서 받은 페이지 제목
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
    { name: "brushSize", icon: BrushSizeIcon, label: "붓 크기" },
    { name: "fillCanvas", icon: FillCanvasIcon, label: "채우기" },
    { name: "eraser", icon: EraserIcon, label: "지우개" },
    { name: "delete", icon: DeleteIcon, label: "삭제하기" },
  ];

  // 도구 버튼 클릭 핸들러
  const handleToolClick = (toolName: string) => {
    console.log(`${toolName} 도구 클릭됨`);
    // 여기에 각 도구별 기능 구현
    switch (toolName) {
      case "brushSize":
        console.log("붓 크기 조절 모드");
        break;
      case "fillCanvas":
        console.log("캔버스 채우기 실행");
        break;
      case "eraser":
        console.log("지우개 모드 활성화");
        break;
      case "delete":
        console.log("캔버스 전체 삭제");
        break;
    }
  };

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
      {toolData.map((tool) => (
        <button
          key={tool.name}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "0.5rem",
            borderRadius: "8px",
            transition: "all 0.2s ease",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100px",
            height: "100px",
          }}
          onClick={() => handleToolClick(tool.name)}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.1)";
            e.currentTarget.style.backgroundColor = "rgba(0, 123, 255, 0.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.backgroundColor = "transparent";
          }}
          title={tool.label} // 툴팁으로 라벨 표시
        >
          <img
            src={tool.icon}
            alt={tool.label}
            style={{
              width: "100%",
              height: "100%",
              display: "block",
              objectFit: "contain",
            }}
          />
        </button>
      ))}
    </div>
  );

  return (
    <BaseLayout
      headerLeft={headerLeft}
      headerCenter={headerCenter}
      headerRight={headerRight}
      leftSidebar={leftSidebar}
      rightSidebar={rightSidebar || defaultRightSidebar} // props로 받은 것이 없으면 기본 도구 사이드바 사용
      hideFooter={true} // ✅ footer 숨김으로 설정
    >
      {children}
    </BaseLayout>
  );
}

export default CanvasLayout;
