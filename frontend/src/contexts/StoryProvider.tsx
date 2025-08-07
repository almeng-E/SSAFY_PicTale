import React, { useState } from "react";
import type { ReactNode } from "react";
import { StoryContext } from "./StoryContext";
import type { StorySelections } from "../types/story";

interface StoryProviderProps {
  children: ReactNode;
}

export const StoryProvider: React.FC<StoryProviderProps> = ({ children }) => {
  const [selections, setSelections] = useState<StorySelections>({});

  const setSubject = (subject: StorySelections["subject"]) => {
    setSelections((prev) => ({ ...prev, subject }));
    console.log("주제 선택됨:", subject?.label);
  };

  const setCharacter = (character: StorySelections["character"]) => {
    setSelections((prev) => ({ ...prev, character }));
    console.log("등장인물 선택됨:", character?.wordText);
  };

  const setBackground = (background: StorySelections["background"]) => {
    setSelections((prev) => ({ ...prev, background }));
    console.log("배경 선택됨:", background?.place_name_kr);
  };

  const setTimeline = (timeline: StorySelections["timeline"]) => {
    setSelections((prev) => ({ ...prev, timeline }));
    console.log("시간대 선택됨:", timeline?.text);
  };

  const setObject = (object: StorySelections["object"]) => {
    setSelections((prev) => ({ ...prev, object }));
    console.log("사물 선택됨:", object?.wordText);
  };

  const setEmotion = (emotion: StorySelections["emotion"]) => {
    setSelections((prev) => ({ ...prev, emotion }));
    console.log("감정 선택됨:", emotion?.wordText);
  };

  const clearSelections = () => {
    setSelections({});
    console.log("모든 선택 초기화됨");
  };

  const getSelectionsSummary = () => {
    const summary: string[] = [];
    if (selections.subject) summary.push(`주제: ${selections.subject.label}`);
    if (selections.character)
      summary.push(`등장인물: ${selections.character.wordText}`);
    if (selections.background)
      summary.push(`배경: ${selections.background.place_name_kr}`);
    if (selections.timeline)
      summary.push(`시간대: ${selections.timeline.text}`);
    if (selections.object) summary.push(`사물: ${selections.object.wordText}`);
    if (selections.emotion)
      summary.push(`감정: ${selections.emotion.wordText}`);
    return summary;
  };

  return (
    <StoryContext.Provider
      value={{
        selections,
        setSubject,
        setCharacter,
        setBackground,
        setTimeline,
        setObject,
        setEmotion,
        clearSelections,
        getSelectionsSummary,
      }}
    >
      {children}
    </StoryContext.Provider>
  );
};
