import React, { createContext, useState, useRef } from "react";
import type { ReactNode } from "react";
import type { ReactSketchCanvasRef } from "react-sketch-canvas";

export type DrawingColor =
  | "black"
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "blue"
  | "purple"
  | "rainbow";

export type DrawingTool = "brushSize" | "fillCanvas" | "eraser" | "delete";

export interface DrawingContextType {
  selectedColor: DrawingColor;
  setSelectedColor: (color: DrawingColor) => void;
  selectedTool: DrawingTool | null;
  setSelectedTool: (tool: DrawingTool) => void;
  brushSize: number;
  setBrushSize: (size: number) => void;
  // 캔버스 관련 추가
  strokeWidth: number;
  setStrokeWidth: (width: number) => void;
  eraserWidth: number;
  setEraserWidth: (width: number) => void;
  // 캔버스 ref와 제어 함수들
  canvasRef: React.MutableRefObject<ReactSketchCanvasRef | null>;
  handleUndo: () => void;
  handleRedo: () => void;
  handleClearCanvas: () => void;
  handleEraseMode: (enabled: boolean) => void;
  // 랜덤 색상 관련
  currentRandomColor: string;
  generateRandomColor: () => void;
}

// Context는 내부에서만 사용
const DrawingContext = createContext<DrawingContextType | undefined>(undefined);

interface DrawingProviderProps {
  children: ReactNode;
}

// Provider만 export
export const DrawingProvider: React.FC<DrawingProviderProps> = ({
  children,
}) => {
  const [selectedColor, setSelectedColor] = useState<DrawingColor>("black");
  const [selectedTool, setSelectedTool] = useState<DrawingTool | null>(
    "brushSize"
  );
  const [brushSize, setBrushSize] = useState<number>(5);

  // 새로운 상태들
  const [strokeWidth, setStrokeWidth] = useState<number>(5);
  const [eraserWidth, setEraserWidth] = useState<number>(10);
  const [currentRandomColor, setCurrentRandomColor] =
    useState<string>("#ff6b6b");
  const canvasRef = useRef<ReactSketchCanvasRef | null>(null);

  // 랜덤 색상 생성 함수
  const generateRandomColor = () => {
    const randomColor = `#${Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0")}`;
    setCurrentRandomColor(randomColor);
  };

  // 캔버스 제어 함수들
  const handleUndo = () => {
    canvasRef.current?.undo();
  };

  const handleRedo = () => {
    canvasRef.current?.redo();
  };

  const handleClearCanvas = () => {
    canvasRef.current?.clearCanvas();
  };

  const handleEraseMode = (enabled: boolean) => {
    canvasRef.current?.eraseMode(enabled);
  };

  return (
    <DrawingContext.Provider
      value={{
        selectedColor,
        setSelectedColor,
        selectedTool,
        setSelectedTool,
        brushSize,
        setBrushSize,
        strokeWidth,
        setStrokeWidth,
        eraserWidth,
        setEraserWidth,
        canvasRef,
        handleUndo,
        handleRedo,
        handleClearCanvas,
        handleEraseMode,
        currentRandomColor,
        generateRandomColor,
      }}
    >
      {children}
    </DrawingContext.Provider>
  );
};

// useDrawing 훅에서 사용할 수 있도록 Context export
export { DrawingContext };
