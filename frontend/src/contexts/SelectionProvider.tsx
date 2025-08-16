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
        console.log("임시저장된 선택 상태 복원됨");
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
      console.log("🎯 선택 상태 임시저장 완료");
    } catch (error) {
      console.error("선택 상태 임시저장 실패:", error);
    }
  };

  // 임시저장 정리 함수
  const clearLocalStorage = () => {
    localStorage.removeItem(TEMP_SELECTION_KEY);
    console.log("🗑️ 선택 상태 임시저장 데이터 정리됨");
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
    console.log("주제 선택됨:", subject.label);
  };

  const setCharacter = (character: CharacterOption) => {
    setState((prev) => ({
      ...prev,
      currentSelections: { ...prev.currentSelections, character },
    }));
    console.log("등장인물 선택됨:", character.wordText);
  };

  const setBackground = (background: BackgroundOption) => {
    setState((prev) => ({
      ...prev,
      currentSelections: { ...prev.currentSelections, background },
    }));
    console.log("배경 선택됨:", background.place_name_kr);
  };

  const setTimeline = (timeline: TimelineOption) => {
    setState((prev) => ({
      ...prev,
      currentSelections: { ...prev.currentSelections, timeline },
    }));
    console.log("시간대 선택됨:", timeline.text);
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
    console.log("배경 시간대 설정됨:", timeline);
  };

  const setObject = (object: ObjectOption) => {
    setState((prev) => ({
      ...prev,
      currentSelections: { ...prev.currentSelections, object },
    }));
    console.log("사물 선택됨:", object.wordText);
  };

  const setEmotion = (emotion: EmotionOption) => {
    setState((prev) => ({
      ...prev,
      currentSelections: { ...prev.currentSelections, emotion },
    }));
    console.log("감정 선택됨:", emotion.wordText);
  };

  const setAction = (action: ActionOption) => {
    setState((prev) => ({
      ...prev,
      currentSelections: { ...prev.currentSelections, action },
    }));
    console.log("행동 선택됨:", action.wordText);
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
    console.log(`단어 선택 시작: ${wordType} (${wordId})`);
  };

  const completeWordSelection = (
    selectedElement:
      | CharacterOption
      | ObjectOption
      | EmotionOption
      | ActionOption
  ) => {
    if (!state.pendingWordSelection) return;

    console.log("단어 선택 완료:", selectedElement);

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
    console.log("단어 선택 취소됨");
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
    console.log(`페이지 ${pageId}의 배경 선택 시작됨`);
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
    console.log("페이지 배경 선택 취소됨");
  };

  // 유틸리티 함수들
  const clearSelections = () => {
    setState({
      currentSelections: {},
      pendingWordSelection: undefined,
      pendingPageBackgroundSelection: undefined,
    });
    clearLocalStorage();
    console.log("모든 선택 초기화됨");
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
