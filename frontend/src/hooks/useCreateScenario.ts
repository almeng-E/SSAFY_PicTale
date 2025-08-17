import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelection } from "./useSelection";
import { useBook } from "./useBook";
import { StoryService } from "../services/story.service";
import type { ImportTalePayload } from "../services/story.service";
import { useNotification } from "../contexts/NotificationProvider";

export const useCreateScenario = () => {
  const navigate = useNavigate();
  const selection = useSelection();
  const book = useBook();
  const {addNotification} = useNotification();

  const [selectedSentenceId, setSelectedSentenceId] = useState<string | null>(
    null
  );

  // 페이지 진입 시 책 생성
  useEffect(() => {
    const { subject, background, timeline } = selection.state.currentSelections;

    if (!book.state.currentBook && subject && background && timeline) {
      book.createBook(subject, background, timeline);
    }
  }, [selection.state.currentSelections, book]);

  // 계산된 상태들
  const currentPage = book.getCurrentPage();
  const currentBook = book.state.currentBook;
  const progress = book.getBookProgress();
  const currentPageIndex = book.getCurrentPageIndex();

  const canGoPrevious = currentPageIndex > 0;
  const canGoNext = currentPageIndex < (currentBook?.pages.length ?? 0) - 1;

  // 준비 상태 확인
  const isReadyToCreateBook = selection.isReadyToCreateBook();
  const isBookReady = !!currentBook;

  // 책 완성 가능 여부 확인 (전체 책에서 최소 1개 이상의 단어 필요)
  const canCompleteBook = (() => {
    if (!currentBook) return false;

    let totalWords = 0;
    for (const page of currentBook.pages) {
      for (const sentence of page.sentences) {
        totalWords += sentence.words?.length || 0;
      }
    }

    return totalWords > 0;
  })();

  // 핸들러들
  const handlers = {
    addPage: () => book.addPage(),

    addSentence: () => {
      if (currentPage) {
        book.addSentence(currentPage.id);
      }
    },

    previousPage: () => book.goToPreviousPage(),

    nextPage: () => book.goToNextPage(),

    selectSentence: (sentenceId: string) => {
      setSelectedSentenceId(
        sentenceId === selectedSentenceId ? null : sentenceId
      );
    },

    startWordSelection: (
      wordType: "character" | "object" | "emotion" | "action"
    ) => {
      if (!currentPage || !selectedSentenceId) {
        addNotification("먼저 단어를 추가할 문장을 선택해주세요!");
        return;
      }

      const dummyWordId = `word-${Date.now()}`;

      selection.startWordSelection(
        currentPage.id,
        selectedSentenceId,
        dummyWordId,
        wordType,
        "/story/create"
      );

      const routeMap = {
        character: "/story/select/character",
        object: "/story/select/object",
        emotion: "/story/select/emotion",
        action: "/story/select/action",
      } as const;

      navigate(routeMap[wordType]);
    },

    deleteWord: (
      pageId: string,
      sentenceId: string,
      wordId: string,
      wordText: string
    ) => {
      const confirmDelete = window.confirm(
        `"${wordText}" 단어를 삭제하시겠습니까?`
      );

      if (confirmDelete) {
        book.deleteWord(pageId, sentenceId, wordId);
      }
    },

    completeBook: () => {
      if (!canCompleteBook) {
        addNotification("책을 완성하려면 최소 한 개 이상의 단어를 추가해주세요! ✏️");
        return;
      }
      (async () => {
        try {
          // 1) 현재 북/페이지/문장 상태로 서버에 저장 요청
          const payload: ImportTalePayload = exportCurrentBookForImport(book);
          const taleId = await StoryService.createTale(payload);

          // 2) 로컬 상태 완전 초기화 (선택 + 책 + 로컬스토리지)
          selection.clearSelections();
          book.clearBook();

          // 3) 커버 그리기 페이지로 이동 (taleId 전달)
          navigate(`/story/create/cover?taleId=${taleId}`);
          addNotification("책의 표지를 그려주세요! 🎨");
        } catch (error) {
          console.error("책 저장 중 오류:", error);
          addNotification("책 저장 중 오류가 발생했습니다. 다시 시도해주세요.");
        }
      })();
    },

    startPageBackgroundSelection: () => {
      if (!currentPage) {
        addNotification("현재 페이지를 찾을 수 없습니다!");
        return;
      }

      // 페이지별 배경 선택 시작
      selection.startPageBackgroundSelection(currentPage.id, "/story/create");

      // 배경 선택 페이지로 이동
      navigate("/story/select/background");
    },

    redirectToSelection: () => {
      navigate("/story/select/subject");
    },
  };

  return {
    // 상태
    currentBook,
    currentPage,
    selectedSentenceId,
    progress,

    // 계산된 상태
    isReadyToCreateBook,
    isBookReady,
    canGoPrevious,
    canGoNext,
    canCompleteBook,

    // 핸들러
    handlers,

    // 추가 정보 (디버깅용)
    debugInfo: {
      currentBookId: currentBook?.id,
      currentPageId: book.state.currentPageId,
      isCreating: book.state.isCreating,
      pendingWordSelection: selection.state.pendingWordSelection,
    },
  };
};

// 현재 Book 상태를 서버 import 포맷으로 변환하는 간단한 exporter
type UiSelectedElement = { wordId?: number; wordImgId?: number };
type UiWord = { selectedElement?: UiSelectedElement };
type UiSentence = { words?: UiWord[] };
type UiPage = {
  pageNumber?: number;
  background?: { id?: number; place_id?: number };
  timeline?: { id?: number };
  sentences?: UiSentence[];
};
type UiBook = {
  subject?: { subject_id?: number; id?: number; subjectId?: number };
  pages?: UiPage[];
  timeline?: { id?: number };
};

function exportCurrentBookForImport(
  book: ReturnType<typeof useBook>
): ImportTalePayload {
  const raw: UiBook = (book.state.currentBook as unknown as UiBook) ?? {};

  // subject 매핑: { subject_id }
  const subject = raw?.subject
    ? {
        subject_id:
          raw.subject.subject_id ?? raw.subject.id ?? raw.subject.subjectId,
      }
    : undefined;

  // 페이지 매핑
  const pages = Array.isArray(raw.pages)
    ? raw.pages.map((p: UiPage, index: number) => {
        const bgId = p?.background?.id ?? p?.background?.place_id;
        const timelineId = p?.timeline?.id ?? raw?.timeline?.id; // 루트 timeline을 보조로 사용해 채움

        const sentences = Array.isArray(p?.sentences)
          ? p.sentences.map((s: UiSentence) => ({
              words: Array.isArray(s?.words)
                ? s.words.map((w: UiWord) => {
                    const se = (w?.selectedElement ?? {}) as UiSelectedElement;
                    const mapped: { wordId?: number; wordImgId?: number } = {};
                    if (typeof se.wordId === "number")
                      mapped.wordId = se.wordId;
                    if (typeof se.wordImgId === "number")
                      mapped.wordImgId = se.wordImgId;
                    return { selectedElement: mapped };
                  })
                : [],
            }))
          : [];

        return {
          pageNumber: p?.pageNumber ?? index + 1,
          background: bgId ? { id: bgId } : undefined,
          timeline: timelineId ? { id: timelineId } : undefined,
          sentences,
        };
      })
    : [];

  const bookOut = {
    subject,
    pages,
  };

  const payload: ImportTalePayload = {
    book: bookOut,
  };
  console.log("payload", payload);
  return payload;
}
