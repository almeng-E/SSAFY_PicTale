import { useEffect, useState, useCallback } from "react";
import { BookService, type BookDetailDto } from "../services/book.service";
import { CommentsService, type StickerDto } from "../services/comments.service";

export interface UseBookDetailOptions {
  taleId?: number; // 동화 ID
  immediate?: boolean; // 초기 로드 여부
}

export interface UseBookDetailState {
  bookData: BookDetailDto | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;

  // 추가 액션들
  toggleBookmark: (isBookmarked: boolean) => Promise<void>;
  praiseBook: () => Promise<void>;
  shareBook: () => Promise<string>;
  isBookmarked: boolean;
  setIsBookmarked: (next: boolean) => void;
  // Comments/Reaction board
  stickers: StickerDto[];
  reactionBackgroundUrl: string | null;
  openComments: () => Promise<void>;
}

export function useBookDetail(
  options: UseBookDetailOptions = {}
): UseBookDetailState {
  const { taleId, immediate = true } = options;

  const [bookData, setBookData] = useState<BookDetailDto | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [stickers, setStickers] = useState<StickerDto[]>([]);
  const [reactionBackgroundUrl, setReactionBackgroundUrl] = useState<
    string | null
  >(null);

  // 책 상세 정보 가져오기
  const fetcher = useCallback(async () => {
    if (!taleId) {
      setError("동화 ID가 필요합니다.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await BookService.getBookDetail(taleId);
      setBookData(data);
      // 책 상세 로드 후 북마크 목록으로 초기 상태 결정
      try {
        const ids = await BookService.getBookmarks();
        setIsBookmarked(ids.includes(taleId));
      } catch {
        // no-op
      }
    } catch (e: unknown) {
      const errorMessage =
        e instanceof Error ? e.message : "책 정보를 불러오는데 실패했습니다.";
      setError(errorMessage);
      console.error("❌ 책 상세 정보 로드 실패:", e);
    } finally {
      setLoading(false);
    }
  }, [taleId]);

  // 북마크 토글
  const toggleBookmark = useCallback(
    async (isBookmarked: boolean) => {
      if (!taleId) return;

      try {
        await BookService.toggleBookmark(taleId, isBookmarked);
        setIsBookmarked(isBookmarked);
      } catch (error) {
        console.error("❌ 북마크 토글 실패:", error);
        throw error;
      }
    },
    [taleId]
  );

  // 칭찬하기
  const praiseBook = useCallback(async () => {
    if (!taleId) return;

    try {
      await BookService.praiseBook(taleId);
    } catch (error) {
      console.error("❌ 칭찬하기 실패:", error);
      throw error;
    }
  }, [taleId]);

  // 공유하기
  const shareBook = useCallback(async (): Promise<string> => {
    if (!taleId) throw new Error("동화 ID가 필요합니다.");

    try {
      const shareUrl = await BookService.shareBook(taleId);
      return shareUrl;
    } catch (error) {
      console.error("❌ 공유하기 실패:", error);
      throw error;
    }
  }, [taleId]);

  // 초기 로드
  useEffect(() => {
    if (!immediate || !taleId) return;

    const loadBookData = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await BookService.getBookDetail(taleId);
        setBookData(data);
        // 초기 로드 시 북마크 상태 동기화
        try {
          const ids = await BookService.getBookmarks();
          setIsBookmarked(ids.includes(taleId));
        } catch {
          // no-op
        }
        // 스티커 목록과 리액션 배경은 모달 오픈 시 지연 로드 예정
      } catch (e: unknown) {
        const errorMessage =
          e instanceof Error ? e.message : "책 정보를 불러오는데 실패했습니다.";
        setError(errorMessage);
        console.error("❌ 책 상세 정보 로드 실패:", e);
      } finally {
        setLoading(false);
      }
    };

    loadBookData();
  }, [immediate, taleId]);

  // 모달 열기 전 필요한 데이터 지연 로드
  const openComments = useCallback(async () => {
    if (!taleId) return;
    try {
      const [stickersRes, bgUrl] = await Promise.all([
        CommentsService.getStickers(),
        CommentsService.getReactionBackground(taleId),
      ]);
      setStickers(stickersRes);
      setReactionBackgroundUrl(bgUrl);
    } catch (error) {
      // no-op
    }
  }, [taleId]);

  return {
    bookData,
    loading,
    error,
    refetch: fetcher,
    toggleBookmark,
    praiseBook,
    shareBook,
    isBookmarked,
    setIsBookmarked,
    stickers,
    reactionBackgroundUrl,
    openComments,
  };
}
