import { createContext, useContext } from "react";
import type { BookDetailDto } from "../services/book.service";

export interface BookDetailContextType {
  // 상태
  bookData: BookDetailDto | null;
  loading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;

  // 데이터 액션
  refetch: () => Promise<void>;

  // 페이지 네비게이션
  goToPage: (page: number) => void;
  goToPreviousPage: () => void;
  goToNextPage: () => void;

  // 책 상호작용
  toggleBookmark: (isBookmarked: boolean) => Promise<void>;
  praiseBook: () => Promise<void>;
  shareBook: () => Promise<string>;
  isBookmarked: boolean;
  setIsBookmarked: (next: boolean) => void;

  // 댓글/스티커 보드
  openComments: () => Promise<void>;
  stickers: Array<{ stickerId: number; stickerImage: string }>;
  reactionBackgroundUrl: string | null;

  // 유틸리티
  getCurrentPageContent: () => {
    leftContent: string | null;
    rightContent: string;
    isTitle: boolean;
  };

  // 네비게이션 상태
  canGoPrevious: boolean;
  canGoNext: boolean;
}

export const BookDetailContext = createContext<
  BookDetailContextType | undefined
>(undefined);

/**
 * BookDetailContext를 사용하는 커스텀 훅
 */
export const useBookDetailContext = (): BookDetailContextType => {
  const context = useContext(BookDetailContext);

  if (context === undefined) {
    throw new Error(
      "useBookDetailContext는 BookDetailProvider 내부에서 사용되어야 합니다."
    );
  }

  return context;
};
