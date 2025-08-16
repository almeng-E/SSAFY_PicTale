import React, { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { BookContext } from "./BookContext";
import type {
  BookState,
  Book,
  Page,
  SubjectOption,
  BackgroundOption,
  TimelineOption,
  CharacterOption,
  ObjectOption,
  EmotionOption,
  ActionOption,
} from "../types/story";

interface BookProviderProps {
  children: ReactNode;
}

// 임시저장 키
const TEMP_BOOK_KEY = "pictale_temp_book";
const TEMP_BOOK_STATE_KEY = "pictale_temp_book_state";

export const BookProvider: React.FC<BookProviderProps> = ({ children }) => {
  const [state, setState] = useState<BookState>({
    currentBook: undefined,
    isCreating: false,
    currentPageId: undefined,
  });

  // 컴포넌트 마운트 시 임시저장된 상태 복원
  useEffect(() => {
    try {
      const tempBookData = localStorage.getItem(TEMP_BOOK_KEY);
      const tempStateData = localStorage.getItem(TEMP_BOOK_STATE_KEY);

      if (tempBookData && tempStateData) {
        const restoredBook: Book = JSON.parse(tempBookData);
        const restoredState: BookState = JSON.parse(tempStateData);

        // Date 객체 복원
        restoredBook.createdAt = new Date(restoredBook.createdAt);
        restoredBook.updatedAt = new Date(restoredBook.updatedAt);

        setState({
          ...restoredState,
          currentBook: restoredBook,
        });

        console.log("임시저장된 책 복원됨:", restoredBook.title);
      }
    } catch (error) {
      console.error("임시저장 복원 실패:", error);
      // 실패 시 localStorage 정리
      localStorage.removeItem(TEMP_BOOK_KEY);
      localStorage.removeItem(TEMP_BOOK_STATE_KEY);
    }
  }, []);

  // 임시저장 함수
  const saveToLocalStorage = (bookData: Book, stateData: BookState) => {
    try {
      localStorage.setItem(TEMP_BOOK_KEY, JSON.stringify(bookData));
      localStorage.setItem(
        TEMP_BOOK_STATE_KEY,
        JSON.stringify({
          isCreating: stateData.isCreating,
          currentPageId: stateData.currentPageId,
        })
      );
      console.log("📚 책 임시저장 완료");
    } catch (error) {
      console.error("임시저장 실패:", error);
    }
  };

  // 임시저장 정리 함수
  const clearLocalStorage = () => {
    localStorage.removeItem(TEMP_BOOK_KEY);
    localStorage.removeItem(TEMP_BOOK_STATE_KEY);
    console.log("🗑️ 임시저장 데이터 정리됨");
  };

  // 상태 변경 시마다 임시저장 (디바운싱)
  useEffect(() => {
    if (state.currentBook && state.isCreating) {
      const timeoutId = setTimeout(() => {
        saveToLocalStorage(state.currentBook!, state);
      }, 1000); // 1초 디바운싱

      return () => clearTimeout(timeoutId);
    }
  }, [state]);

  // 유틸리티 함수들
  const generateId = () => Math.random().toString(36).substr(2, 9);

  // 책 관리
  const createBook = (
    subject: SubjectOption,
    background: BackgroundOption,
    timeline: TimelineOption
  ) => {
    const bookId = generateId();
    const firstPageId = generateId();

    const newBook: Book = {
      id: bookId,
      title: `${subject.label} 이야기`,
      subject,
      background,
      timeline,
      pages: [
        {
          id: firstPageId,
          pageNumber: 1,
          sentences: [],
          isComplete: false,
          // 첫 페이지에 기본 배경 설정
          background,
          timeline,
        },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
      isComplete: false,
    };

    setState((prev) => ({
      ...prev,
      currentBook: newBook,
      isCreating: true,
      currentPageId: firstPageId,
    }));

    console.log("새 책 생성됨:", newBook.title);
  };

  const updateBookTitle = (title: string) => {
    if (!state.currentBook) return;

    setState((prev) => ({
      ...prev,
      currentBook: prev.currentBook
        ? {
            ...prev.currentBook,
            title,
            updatedAt: new Date(),
          }
        : undefined,
    }));
  };

  const completeBook = () => {
    if (!state.currentBook) return;

    setState((prev) => ({
      ...prev,
      currentBook: prev.currentBook
        ? {
            ...prev.currentBook,
            isComplete: true,
            updatedAt: new Date(),
          }
        : undefined,
      isCreating: false,
    }));

    // 책 완성 시 임시저장 데이터 정리
    clearLocalStorage();
    console.log("책 완성됨!");
  };

  // 페이지 관리
  const addPage = () => {
    if (!state.currentBook) return;

    const newPageId = generateId();
    const newPageNumber = state.currentBook.pages.length + 1;

    // 가장 최근 페이지(마지막 페이지)의 배경 정보를 가져옴
    const lastPage =
      state.currentBook.pages[state.currentBook.pages.length - 1];
    const inheritedBackground =
      lastPage?.background || state.currentBook.background;
    const inheritedTimeline = lastPage?.timeline || state.currentBook.timeline;

    setState((prev) => ({
      ...prev,
      currentBook: prev.currentBook
        ? {
            ...prev.currentBook,
            pages: [
              ...prev.currentBook.pages,
              {
                id: newPageId,
                pageNumber: newPageNumber,
                sentences: [],
                isComplete: false,
                // 새 페이지는 가장 최근 페이지의 배경을 상속
                background: inheritedBackground,
                timeline: inheritedTimeline,
              },
            ],
            updatedAt: new Date(),
          }
        : undefined,
      currentPageId: newPageId,
    }));

    console.log(`새 페이지 추가됨: ${newPageNumber}페이지`);
  };

  const deletePage = (pageId: string) => {
    if (!state.currentBook) return;

    setState((prev) => ({
      ...prev,
      currentBook: prev.currentBook
        ? {
            ...prev.currentBook,
            pages: prev.currentBook.pages.filter((page) => page.id !== pageId),
            updatedAt: new Date(),
          }
        : undefined,
      currentPageId:
        prev.currentPageId === pageId ? undefined : prev.currentPageId,
    }));
  };

  const setCurrentPage = (pageId: string) => {
    setState((prev) => ({
      ...prev,
      currentPageId: pageId,
    }));
  };

  const getCurrentPage = (): Page | undefined => {
    if (!state.currentBook || !state.currentPageId) return undefined;
    return state.currentBook.pages.find(
      (page) => page.id === state.currentPageId
    );
  };

  // 페이지 네비게이션
  const getCurrentPageIndex = (): number => {
    if (!state.currentBook || !state.currentPageId) return -1;
    return state.currentBook.pages.findIndex(
      (page) => page.id === state.currentPageId
    );
  };

  const goToPreviousPage = () => {
    if (!state.currentBook) return;
    const currentIndex = getCurrentPageIndex();
    if (currentIndex > 0) {
      const previousPage = state.currentBook.pages[currentIndex - 1];
      setCurrentPage(previousPage.id);
    }
  };

  const goToNextPage = () => {
    if (!state.currentBook) return;
    const currentIndex = getCurrentPageIndex();
    if (currentIndex < state.currentBook.pages.length - 1) {
      const nextPage = state.currentBook.pages[currentIndex + 1];
      setCurrentPage(nextPage.id);
    }
  };

  const goToPageByNumber = (pageNumber: number) => {
    if (!state.currentBook) return;
    const page = state.currentBook.pages.find(
      (p) => p.pageNumber === pageNumber
    );
    if (page) {
      setCurrentPage(page.id);
    }
  };

  // 문장 관리
  const addSentence = (pageId: string) => {
    if (!state.currentBook) return;

    const newSentenceId = generateId();

    setState((prev) => ({
      ...prev,
      currentBook: prev.currentBook
        ? {
            ...prev.currentBook,
            pages: prev.currentBook.pages.map((page) =>
              page.id === pageId
                ? {
                    ...page,
                    sentences: [
                      ...page.sentences,
                      {
                        id: newSentenceId,
                        words: [],
                        text: "",
                        isComplete: false,
                      },
                    ],
                  }
                : page
            ),
            updatedAt: new Date(),
          }
        : undefined,
    }));

    console.log("새 문장 추가됨");
  };

  const deleteSentence = (pageId: string, sentenceId: string) => {
    if (!state.currentBook) return;

    setState((prev) => ({
      ...prev,
      currentBook: prev.currentBook
        ? {
            ...prev.currentBook,
            pages: prev.currentBook.pages.map((page) =>
              page.id === pageId
                ? {
                    ...page,
                    sentences: page.sentences.filter(
                      (sentence) => sentence.id !== sentenceId
                    ),
                  }
                : page
            ),
            updatedAt: new Date(),
          }
        : undefined,
    }));
  };

  const updateSentenceText = (
    pageId: string,
    sentenceId: string,
    text: string
  ) => {
    if (!state.currentBook) return;

    setState((prev) => ({
      ...prev,
      currentBook: prev.currentBook
        ? {
            ...prev.currentBook,
            pages: prev.currentBook.pages.map((page) =>
              page.id === pageId
                ? {
                    ...page,
                    sentences: page.sentences.map((sentence) =>
                      sentence.id === sentenceId
                        ? {
                            ...sentence,
                            text,
                            isComplete: text.trim().length > 0,
                          }
                        : sentence
                    ),
                  }
                : page
            ),
            updatedAt: new Date(),
          }
        : undefined,
    }));
  };

  // 단어 관리
  const addWord = (
    pageId: string,
    sentenceId: string,
    text: string,
    type: "normal" | "character" | "object" | "emotion" | "action"
  ) => {
    if (!state.currentBook) return;

    const newWordId = generateId();

    setState((prev) => ({
      ...prev,
      currentBook: prev.currentBook
        ? {
            ...prev.currentBook,
            pages: prev.currentBook.pages.map((page) =>
              page.id === pageId
                ? {
                    ...page,
                    sentences: page.sentences.map((sentence) =>
                      sentence.id === sentenceId
                        ? {
                            ...sentence,
                            words: [
                              ...sentence.words,
                              {
                                id: newWordId,
                                text,
                                type,
                                selectedElement: undefined,
                              },
                            ],
                          }
                        : sentence
                    ),
                  }
                : page
            ),
            updatedAt: new Date(),
          }
        : undefined,
    }));

    console.log(`새 단어 추가됨: ${text} (${type})`);
  };

  const updateWord = (
    pageId: string,
    sentenceId: string,
    wordId: string,
    selectedElement:
      | CharacterOption
      | ObjectOption
      | EmotionOption
      | ActionOption
  ) => {
    if (!state.currentBook) return;

    setState((prev) => ({
      ...prev,
      currentBook: prev.currentBook
        ? {
            ...prev.currentBook,
            pages: prev.currentBook.pages.map((page) =>
              page.id === pageId
                ? {
                    ...page,
                    sentences: page.sentences.map((sentence) =>
                      sentence.id === sentenceId
                        ? {
                            ...sentence,
                            words: sentence.words.map((word) =>
                              word.id === wordId
                                ? {
                                    ...word,
                                    selectedElement,
                                  }
                                : word
                            ),
                          }
                        : sentence
                    ),
                  }
                : page
            ),
            updatedAt: new Date(),
          }
        : undefined,
    }));

    console.log("단어 선택 요소 업데이트됨:", selectedElement);
  };

  // 선택된 요소를 새 단어로 문장에 추가
  const addWordToSentence = (
    pageId: string,
    sentenceId: string,
    selectedElement:
      | CharacterOption
      | ObjectOption
      | EmotionOption
      | ActionOption,
    wordType: "character" | "object" | "emotion" | "action"
  ) => {
    if (!state.currentBook) return;

    const newWordId = generateId();
    const wordText = selectedElement.wordText || "단어";

    setState((prev) => ({
      ...prev,
      currentBook: prev.currentBook
        ? {
            ...prev.currentBook,
            pages: prev.currentBook.pages.map((page) =>
              page.id === pageId
                ? {
                    ...page,
                    sentences: page.sentences.map((sentence) =>
                      sentence.id === sentenceId
                        ? {
                            ...sentence,
                            words: [
                              ...sentence.words,
                              {
                                id: newWordId,
                                text: wordText,
                                type: wordType,
                                selectedElement,
                              },
                            ],
                          }
                        : sentence
                    ),
                  }
                : page
            ),
            updatedAt: new Date(),
          }
        : undefined,
    }));

    console.log(`새 단어가 문장에 추가됨: ${wordText} (${wordType})`);
  };

  const deleteWord = (pageId: string, sentenceId: string, wordId: string) => {
    if (!state.currentBook) return;

    setState((prev) => ({
      ...prev,
      currentBook: prev.currentBook
        ? {
            ...prev.currentBook,
            pages: prev.currentBook.pages.map((page) =>
              page.id === pageId
                ? {
                    ...page,
                    sentences: page.sentences.map((sentence) =>
                      sentence.id === sentenceId
                        ? {
                            ...sentence,
                            words: sentence.words.filter(
                              (word) => word.id !== wordId
                            ),
                          }
                        : sentence
                    ),
                  }
                : page
            ),
            updatedAt: new Date(),
          }
        : undefined,
    }));
  };

  // 유틸리티
  const clearBook = () => {
    setState({
      currentBook: undefined,
      isCreating: false,
      currentPageId: undefined,
    });
    clearLocalStorage();
    console.log("책 데이터 초기화됨");
  };

  const getBookProgress = () => {
    if (!state.currentBook) {
      return { totalPages: 0, completedPages: 0, completedSentences: 0 };
    }

    const totalPages = state.currentBook.pages.length;
    const completedPages = state.currentBook.pages.filter(
      (page) => page.isComplete
    ).length;
    const completedSentences = state.currentBook.pages.reduce(
      (total, page) =>
        total + page.sentences.filter((sentence) => sentence.isComplete).length,
      0
    );

    return { totalPages, completedPages, completedSentences };
  };

  // 페이지별 배경 관리
  const setPageBackground = (
    pageId: string,
    background: BackgroundOption,
    timeline: TimelineOption
  ) => {
    if (!state.currentBook) return;

    setState((prev) => ({
      ...prev,
      currentBook: prev.currentBook
        ? {
            ...prev.currentBook,
            pages: prev.currentBook.pages.map((page) =>
              page.id === pageId
                ? {
                    ...page,
                    background,
                    timeline,
                  }
                : page
            ),
            updatedAt: new Date(),
          }
        : undefined,
    }));

    console.log(
      `페이지 ${pageId}의 배경이 변경됨: ${background.place_name_kr} - ${timeline.text}`
    );
  };

  const getPageBackground = (pageId: string) => {
    if (!state.currentBook) return {};

    const page = state.currentBook.pages.find((p) => p.id === pageId);
    return {
      background: page?.background,
      timeline: page?.timeline,
    };
  };

  return (
    <BookContext.Provider
      value={{
        state,
        createBook,
        updateBookTitle,
        completeBook,
        addPage,
        deletePage,
        setCurrentPage,
        getCurrentPage,
        getCurrentPageIndex,
        goToPreviousPage,
        goToNextPage,
        goToPageByNumber,
        addSentence,
        deleteSentence,
        updateSentenceText,
        addWord,
        addWordToSentence,
        updateWord,
        deleteWord,
        setPageBackground,
        getPageBackground,
        clearBook,
        getBookProgress,
      }}
    >
      {children}
    </BookContext.Provider>
  );
};
