import React, { useState, useCallback, useMemo } from "react";
import type { ReactNode } from "react";
import { BookDetailContext } from "./BookDetailContext";
import { useBookDetail } from "../hooks/useBookDetail";

interface BookDetailProviderProps {
  children: ReactNode;
  taleId: number; // 동화 ID (required)
}

export const BookDetailProvider: React.FC<BookDetailProviderProps> = ({
  children,
  taleId,
}) => {
  console.log("🎯 BookDetailProvider - taleId:", taleId);

  const [currentPage, setCurrentPage] = useState(0); // 0: 표지, 1~N: 실제 페이지

  // useBookDetail 훅으로 데이터 관리
  const {
    bookData,
    loading,
    error,
    refetch,
    toggleBookmark,
    praiseBook,
    shareBook,
    isBookmarked,
    setIsBookmarked,
    openComments,
    stickers,
    reactionBackgroundUrl,
  } = useBookDetail({ taleId, immediate: true });

  // 총 페이지 수 계산 (표지 + 실제 페이지들)
  const totalPages = useMemo(() => {
    return bookData ? bookData.pages.length + 1 : 1;
  }, [bookData]);

  // 페이지 네비게이션 함수들
  const goToPage = useCallback(
    (page: number) => {
      if (page >= 0 && page < totalPages) {
        setCurrentPage(page);
        console.log(`📖 페이지 이동: ${page + 1}/${totalPages}`);
      }
    },
    [totalPages]
  );

  const goToPreviousPage = useCallback(() => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
      console.log(`📖 이전 페이지로: ${currentPage}/${totalPages}`);
    }
  }, [currentPage, totalPages]);

  const goToNextPage = useCallback(() => {
    if (currentPage < totalPages - 1) {
      setCurrentPage((prev) => prev + 1);
      console.log(`📖 다음 페이지로: ${currentPage + 2}/${totalPages}`);
    }
  }, [currentPage, totalPages]);

  // 현재 페이지 컨텐츠 가져오기
  const getCurrentPageContent = useCallback(() => {
    if (!bookData) {
      return {
        leftContent: null,
        rightContent: "로딩 중...",
        isTitle: true,
      };
    }

    if (currentPage === 0) {
      // 표지 페이지
      return {
        leftContent: bookData.page0.leftImage,
        rightContent: bookData.page0.rightText,
        isTitle: true,
      };
    } else {
      // 스토리 페이지
      const pageData = bookData.pages[currentPage - 1];
      return {
        leftContent: pageData?.sceneArtwork || null,
        rightContent: pageData?.sceneText || "페이지를 찾을 수 없습니다.",
        isTitle: false,
      };
    }
  }, [bookData, currentPage]);

  // 네비게이션 상태
  const canGoPrevious = currentPage > 0;
  const canGoNext = currentPage < totalPages - 1;

  // Context value
  const contextValue = useMemo(
    () => ({
      // 상태
      bookData,
      loading,
      error,
      currentPage,
      totalPages,

      // 데이터 액션
      refetch,

      // 페이지 네비게이션
      goToPage,
      goToPreviousPage,
      goToNextPage,

      // 책 상호작용
      toggleBookmark,
      praiseBook,
      shareBook,
      // 북마크 상태
      isBookmarked,
      setIsBookmarked,
      // 댓글/스티커 보드
      openComments,
      stickers,
      reactionBackgroundUrl,

      // 유틸리티
      getCurrentPageContent,

      // 네비게이션 상태
      canGoPrevious,
      canGoNext,
    }),
    [
      bookData,
      loading,
      error,
      currentPage,
      totalPages,
      refetch,
      goToPage,
      goToPreviousPage,
      goToNextPage,
      toggleBookmark,
      praiseBook,
      shareBook,
      getCurrentPageContent,
      canGoPrevious,
      canGoNext,
      isBookmarked,
      setIsBookmarked,
      openComments,
      stickers,
      reactionBackgroundUrl,
    ]
  );

  return (
    <BookDetailContext.Provider value={contextValue}>
      {children}
    </BookDetailContext.Provider>
  );
};
