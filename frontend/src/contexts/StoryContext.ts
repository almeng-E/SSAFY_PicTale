import { createContext } from "react";
import type { StorySelections } from "../types/story";

export interface StoryContextType {
  selections: StorySelections;
  setSubject: (subject: StorySelections["subject"]) => void;
  setCharacter: (character: StorySelections["character"]) => void;
  setBackground: (background: StorySelections["background"]) => void;
  setTimeline: (timeline: StorySelections["timeline"]) => void;
  setObject: (object: StorySelections["object"]) => void; // 추가
  setEmotion: (emotion: StorySelections["emotion"]) => void; // 추가
  clearSelections: () => void;
  getSelectionsSummary: () => string[];
}

export const StoryContext = createContext<StoryContextType | undefined>(
  undefined
);
