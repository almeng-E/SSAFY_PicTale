import { createContext } from "react";
import type {
  BookState,
  Page,
  SubjectOption,
  BackgroundOption,
  TimelineOption,
  CharacterOption,
  ObjectOption,
  EmotionOption,
  ActionOption,
} from "../types/story";

export interface BookContextType {
  // 상태
  state: BookState;

  // 책 관리
  createBook: (
    subject: SubjectOption,
    background: BackgroundOption,
    timeline: TimelineOption
  ) => void;
  updateBookTitle: (title: string) => void;
  completeBook: () => void;

  // 페이지 관리
  addPage: () => void;
  deletePage: (pageId: string) => void;
  setCurrentPage: (pageId: string) => void;
  getCurrentPage: () => Page | undefined;
  getCurrentPageIndex: () => number;
  goToPreviousPage: () => void;
  goToNextPage: () => void;
  goToPageByNumber: (pageNumber: number) => void;

  // 문장 관리
  addSentence: (pageId: string) => void;
  deleteSentence: (pageId: string, sentenceId: string) => void;
  updateSentenceText: (
    pageId: string,
    sentenceId: string,
    text: string
  ) => void;

  // 단어 관리
  addWord: (
    pageId: string,
    sentenceId: string,
    text: string,
    type: "normal" | "character" | "object" | "emotion" | "action"
  ) => void;
  addWordToSentence: (
    pageId: string,
    sentenceId: string,
    selectedElement:
      | CharacterOption
      | ObjectOption
      | EmotionOption
      | ActionOption,
    wordType: "character" | "object" | "emotion" | "action"
  ) => void;
  updateWord: (
    pageId: string,
    sentenceId: string,
    wordId: string,
    selectedElement:
      | CharacterOption
      | ObjectOption
      | EmotionOption
      | ActionOption
  ) => void;
  deleteWord: (pageId: string, sentenceId: string, wordId: string) => void;

  // 페이지별 배경 관리
  setPageBackground: (
    pageId: string,
    background: BackgroundOption,
    timeline: TimelineOption
  ) => void;
  getPageBackground: (pageId: string) => {
    background?: BackgroundOption;
    timeline?: TimelineOption;
  };

  // 유틸리티
  clearBook: () => void;
  getBookProgress: () => {
    totalPages: number;
    completedPages: number;
    completedSentences: number;
  };
}

export const BookContext = createContext<BookContextType | undefined>(
  undefined
);
