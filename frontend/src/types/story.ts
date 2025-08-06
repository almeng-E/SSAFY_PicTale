// ===== 선택 옵션 타입들 (기존 UI 컴포넌트용) =====
export interface SubjectOption {
  id: string;
  label: string;
  backgroundColor: string;
  placeholder: string;
}

export interface CharacterOption {
  id: number;
  text: string;
  image: string | null;
}

export interface BackgroundOption {
  id: number;
  text: string;
  emoji: string;
  backgroundColor: string;
}

export interface TimelineOption {
  id: number;
  text: string;
  emoji: string;
  backgroundColor: string;
}

export interface ObjectOption {
  id: number;
  text: string;
  emoji: string;
  backgroundColor: string;
}

export interface EmotionOption {
  id: number;
  text: string;
  emoji: string;
  backgroundColor: string;
}

export interface ActionOption {
  id: number;
  text: string;
  emoji: string;
  backgroundColor: string;
}

// ===== 선택 상태 인터페이스 (임시 선택용) =====
export interface StorySelections {
  subject?: SubjectOption;
  character?: CharacterOption;
  background?: BackgroundOption;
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
}

// 책 상태 관리용 (실제 데이터)
export interface BookState {
  currentBook?: Book;
  isCreating: boolean;
  currentPageId?: string;
}
