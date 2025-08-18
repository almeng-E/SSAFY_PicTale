import { createContext } from "react";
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

export interface SelectionContextType {
  // 상태
  state: SelectionState;

  // 기본 선택 액션들
  setSubject: (subject: SubjectOption) => void;
  setCharacter: (character: CharacterOption) => void;
  setBackground: (background: BackgroundOption) => void;
  setTimeline: (timeline: TimelineOption) => void;
  setBackgroundTimeline: (timeline: "noon" | "night") => void; // 새로운 배경 시간대 설정
  setObject: (object: ObjectOption) => void;
  setEmotion: (emotion: EmotionOption) => void;
  setAction: (action: ActionOption) => void;

  // 단어 선택 플로우 관리
  startWordSelection: (
    pageId: string,
    sentenceId: string,
    wordId: string,
    wordType: "character" | "object" | "emotion" | "action",
    returnPath: string
  ) => void;
  completeWordSelection: (
    selectedElement:
      | CharacterOption
      | ObjectOption
      | EmotionOption
      | ActionOption
  ) => void;
  cancelWordSelection: () => void;

  // 페이지별 배경 선택 플로우 관리
  startPageBackgroundSelection: (pageId: string, returnPath: string) => void;
  completePageBackgroundSelection: () => void;
  cancelPageBackgroundSelection: () => void;

  // 유틸리티
  clearSelections: () => void;
  getSelectionsSummary: () => string[];

  // 책 생성 준비 상태 확인
  isReadyToCreateBook: () => boolean;
}

export const SelectionContext = createContext<SelectionContextType | undefined>(
  undefined
);
