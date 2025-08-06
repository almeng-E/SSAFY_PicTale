import React, { createContext, useState } from "react";
import type { ReactNode } from "react";

export type DrawingColor =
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
  const [selectedColor, setSelectedColor] = useState<DrawingColor>("red");
  const [selectedTool, setSelectedTool] = useState<DrawingTool | null>(
    "brushSize"
  );
  const [brushSize, setBrushSize] = useState<number>(5);

  return (
    <DrawingContext.Provider
      value={{
        selectedColor,
        setSelectedColor,
        selectedTool,
        setSelectedTool,
        brushSize,
        setBrushSize,
      }}
    >
      {children}
    </DrawingContext.Provider>
  );
};

// useDrawing 훅에서 사용할 수 있도록 Context export
export { DrawingContext };
