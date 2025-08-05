import React, { createContext, useContext, useState } from "react";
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

export const DrawingContext = createContext<DrawingContextType | undefined>(
  undefined
);

export const useDrawing = () => {
  const context = useContext(DrawingContext);
  if (!context) {
    throw new Error("useDrawing must be used within a DrawingProvider");
  }
  return context;
};

interface DrawingProviderProps {
  children: ReactNode;
}

export const DrawingProvider: React.FC<DrawingProviderProps> = ({
  children,
}) => {
  const [selectedColor, setSelectedColor] = useState<DrawingColor>("red");
  const [selectedTool, setSelectedTool] = useState<DrawingTool | null>(null);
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
