import { createContext } from "react";
import type { StorySelections } from "../types/story";

export interface StoryContextType {
  selections: StorySelections;
  setSubject: (subject: StorySelections["subject"]) => void;
  setCharacter: (character: StorySelections["character"]) => void;
  setBackground: (background: StorySelections["background"]) => void; // 추가
  setTimeline: (timeline: StorySelections["timeline"]) => void;
  clearSelections: () => void;
  getSelectionsSummary: () => string[];
}

export const StoryContext = createContext<StoryContextType | undefined>(
  undefined
);
