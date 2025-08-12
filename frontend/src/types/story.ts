// 새로운 WordData 기반 타입들을 import
import type {
  SubjectData,
  CharacterData,
  ObjectData,
  EmotionData,
  ActionData,
} from "./words";
import type { BackgroundData } from "../data/backgrounds";

// ===== 선택 옵션 타입들 (기존 UI 컴포넌트용) =====
export type SubjectOption = SubjectData;

export type CharacterOption = CharacterData;

export type BackgroundOption = BackgroundData;

export interface TimelineOption {
  id: number;
  text: string;
  emoji: string;
  backgroundColor: string;
}

export type ObjectOption = ObjectData;

export type EmotionOption = EmotionData;

export type ActionOption = ActionData;

// ===== 선택 상태 인터페이스 (임시 선택용) =====
export interface StorySelections {
  subject?: SubjectOption;
  character?: CharacterOption;
  background?: BackgroundOption;
  backgroundTimeline?: "noon" | "night"; // 배경 이미지의 시간대
  timeline?: TimelineOption;
  object?: ObjectOption;
  emotion?: EmotionOption;
  action?: ActionOption;
}

// ===== 실제 스토리 데이터 구조 (계층적) =====

// 단어 (문장의 최소 단위)
export interface Word {
  id: string;
  text: string;
  type: "character" | "object" | "emotion" | "action" | "normal";
  selectedElement?:
    | CharacterOption
    | ObjectOption
    | EmotionOption
    | ActionOption;
}

// 문장 (단어들의 집합)
export interface Sentence {
  id: string;
  words: Word[];
  text: string; // 완성된 문장 텍스트
  isComplete: boolean;
}

// 페이지 (문장들의 집합)
export interface Page {
  id: string;
  pageNumber: number;
  sentences: Sentence[];
  isComplete: boolean;
  // 페이지별 배경 정보 추가
  background?: BackgroundOption;
  timeline?: TimelineOption;
}

// 책 (전체 스토리)
export interface Book {
  id: string;
  title: string;
  subject: SubjectOption;
  background: BackgroundOption;
  timeline: TimelineOption;
  pages: Page[];
  createdAt: Date;
  updatedAt: Date;
  isComplete: boolean;
}

// ===== Context 상태 인터페이스들 =====

// 선택 상태 관리용 (임시 선택)
export interface SelectionState {
  currentSelections: StorySelections;
  pendingWordSelection?: {
    pageId: string;
    sentenceId: string;
    wordId: string;
    wordType: "character" | "object" | "emotion" | "action";
    returnPath: string; // 선택 완료 후 돌아갈 경로
  };
  // 페이지별 배경 선택용 상태 추가
  pendingPageBackgroundSelection?: {
    pageId: string;
    returnPath: string; // 배경 선택 완료 후 돌아갈 경로
  };
}

// 책 상태 관리용 (실제 데이터)
export interface BookState {
  currentBook?: Book;
  isCreating: boolean;
  currentPageId?: string;
}
