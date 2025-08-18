import React, { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { SelectionContext } from "./SelectionContext";
import type {
  SelectionState,
  SubjectOption,
  CharacterOption,
  BackgroundOption,
  TimelineOption,
  ObjectOption,
  EmotionOption,
  ActionOption,
} from "../types/story";

interface SelectionProviderProps {
  children: ReactNode;
}

// 임시저장 키
const TEMP_SELECTION_KEY = "pictale_temp_selection";

export const SelectionProvider: React.FC<SelectionProviderProps> = ({
  children,
}) => {
  const [state, setState] = useState<SelectionState>({
    currentSelections: {},
    pendingWordSelection: undefined,
  });

  // 컴포넌트 마운트 시 임시저장된 상태 복원
  useEffect(() => {
    try {
      const tempSelectionData = localStorage.getItem(TEMP_SELECTION_KEY);

      if (tempSelectionData) {
        const restoredState: SelectionState = JSON.parse(tempSelectionData);
        setState(restoredState);
      }
    } catch (error) {
      console.error("선택 상태 복원 실패:", error);
      localStorage.removeItem(TEMP_SELECTION_KEY);
    }
  }, []);

  // 임시저장 함수
  const saveToLocalStorage = (selectionState: SelectionState) => {
    try {
      localStorage.setItem(TEMP_SELECTION_KEY, JSON.stringify(selectionState));
      // no-op
    } catch (error) {
      console.error("선택 상태 임시저장 실패:", error);
    }
  };

  // 임시저장 정리 함수
  const clearLocalStorage = () => {
    localStorage.removeItem(TEMP_SELECTION_KEY);
    // no-op
  };

  // 상태 변경 시마다 임시저장 (디바운싱)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      saveToLocalStorage(state);
    }, 500); // 500ms 디바운싱

    return () => clearTimeout(timeoutId);
  }, [state]);

  // 기본 선택 액션들
  const setSubject = (subject: SubjectOption) => {
    setState((prev) => ({
      ...prev,
      currentSelections: { ...prev.currentSelections, subject },
    }));
  };

  const setCharacter = (character: CharacterOption) => {
    setState((prev) => ({
      ...prev,
      currentSelections: { ...prev.currentSelections, character },
    }));
    // no-op
  };

  const setBackground = (background: BackgroundOption) => {
    setState((prev) => ({
      ...prev,
      currentSelections: { ...prev.currentSelections, background },
    }));
    // no-op
  };

  const setTimeline = (timeline: TimelineOption) => {
    setState((prev) => ({
      ...prev,
      currentSelections: { ...prev.currentSelections, timeline },
    }));
    // no-op
  };

  // 배경 이미지의 시간대 (noon/night) 설정
  const setBackgroundTimeline = (timeline: "noon" | "night") => {
    setState((prev) => ({
      ...prev,
      currentSelections: {
        ...prev.currentSelections,
        backgroundTimeline: timeline,
      },
    }));
    // no-op
  };

  const setObject = (object: ObjectOption) => {
    setState((prev) => ({
      ...prev,
      currentSelections: { ...prev.currentSelections, object },
    }));
    // no-op
  };

  const setEmotion = (emotion: EmotionOption) => {
    setState((prev) => ({
      ...prev,
      currentSelections: { ...prev.currentSelections, emotion },
    }));
    // no-op
  };

  const setAction = (action: ActionOption) => {
    setState((prev) => ({
      ...prev,
      currentSelections: { ...prev.currentSelections, action },
    }));
    // no-op
  };

  // 단어 선택 플로우 관리
  const startWordSelection = (
    pageId: string,
    sentenceId: string,
    wordId: string,
    wordType: "character" | "object" | "emotion" | "action",
    returnPath: string
  ) => {
    setState((prev) => ({
      ...prev,
      pendingWordSelection: {
        pageId,
        sentenceId,
        wordId,
        wordType,
        returnPath,
      },
    }));
    // no-op
  };

  const completeWordSelection = (
    selectedElement:
      | CharacterOption
      | ObjectOption
      | EmotionOption
      | ActionOption
  ) => {
    if (!state.pendingWordSelection) return;

    // no-op

    // BookContext에서 실제 단어 업데이트는 별도로 처리됨
    // 여기서는 선택 완료만 처리
    setState((prev) => ({
      ...prev,
      pendingWordSelection: undefined,
    }));
  };

  const cancelWordSelection = () => {
    setState((prev) => ({
      ...prev,
      pendingWordSelection: undefined,
    }));
    // no-op
  };

  // 페이지별 배경 선택 플로우 관리
  const startPageBackgroundSelection = (pageId: string, returnPath: string) => {
    setState((prev) => ({
      ...prev,
      pendingPageBackgroundSelection: {
        pageId,
        returnPath,
      },
      // 현재 선택 상태 초기화 (새로운 배경 선택을 위해)
      // currentSelections: {
      //   ...prev.currentSelections,
      //   background: undefined,
      //   timeline: undefined,
      // },
    }));
    // no-op
  };

  const completePageBackgroundSelection = () => {
    setState((prev) => ({
      ...prev,
      pendingPageBackgroundSelection: undefined,
    }));
  };

  const cancelPageBackgroundSelection = () => {
    setState((prev) => ({
      ...prev,
      pendingPageBackgroundSelection: undefined,
      currentSelections: {
        ...prev.currentSelections,
        background: undefined,
        timeline: undefined,
      },
    }));
    // no-op
  };

  // 유틸리티 함수들
  const clearSelections = () => {
    setState({
      currentSelections: {},
      pendingWordSelection: undefined,
      pendingPageBackgroundSelection: undefined,
    });
    clearLocalStorage();
  };

  const getSelectionsSummary = (): string[] => {
    const { currentSelections } = state;
    const summary: string[] = [];

    if (currentSelections.subject)
      summary.push(`주제: ${currentSelections.subject.label}`);
    if (currentSelections.character)
      summary.push(`등장인물: ${currentSelections.character.wordText}`);
    if (currentSelections.background)
      summary.push(`배경: ${currentSelections.background.place_name_kr}`);
    if (currentSelections.timeline)
      summary.push(`시간대: ${currentSelections.timeline.text}`);
    if (currentSelections.object)
      summary.push(`사물: ${currentSelections.object.wordText}`);
    if (currentSelections.emotion)
      summary.push(`감정: ${currentSelections.emotion.wordText}`);
    if (currentSelections.action)
      summary.push(`행동: ${currentSelections.action.wordText}`);

    return summary;
  };

  const isReadyToCreateBook = (): boolean => {
    const { currentSelections } = state;
    return !!(
      currentSelections.subject &&
      currentSelections.background &&
      currentSelections.timeline
    );
  };

  return (
    <SelectionContext.Provider
      value={{
        state,
        setSubject,
        setCharacter,
        setBackground,
        setTimeline,
        setBackgroundTimeline,
        setObject,
        setEmotion,
        setAction,
        startWordSelection,
        completeWordSelection,
        cancelWordSelection,
        startPageBackgroundSelection,
        completePageBackgroundSelection,
        cancelPageBackgroundSelection,
        clearSelections,
        getSelectionsSummary,
        isReadyToCreateBook,
      }}
    >
      {children}
    </SelectionContext.Provider>
  );
};
