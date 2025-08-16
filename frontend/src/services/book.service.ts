import api from "../config/axiosInstance";
import { endpoints } from "../config/api";

/**
 * 백엔드 API 응답 타입 정의
 */

export interface BookPageZero {
  leftImage: string;
  rightText: string;
}

export interface BookPage {
  sceneSeq: number;
  sceneArtwork: string;
  sceneText: string;
}

export interface BookDetailDto {
  taleId: number;
  title: string;
  authorNickname: string;
  subjectName: string;
  coverForList: string | null;
  page0: BookPageZero;
  pages: BookPage[];
}

/**
 * Book API Service
 * 책/동화 관련 모든 API 호출을 담당
 */
export const BookService = {
  /**
   * 개별 책 상세 조회
   * @param taleId 동화 ID
   * @returns Promise<BookDetailDto> 책 상세 정보
   */
  async getBookDetail(taleId: number): Promise<BookDetailDto> {
    try {
      const response = await api.get<BookDetailDto>(
        `${endpoints.tales}/read/${taleId}`
      );
      return response.data;
    } catch (error) {
      console.error(`책 ID ${taleId} 상세 조회 실패:`, error);
      throw error;
    }
  },

  /**
   * 책 북마크 토글 (추후 구현)
   * @param taleId 동화 ID
   * @param isBookmarked 북마크 상태
   */
  async toggleBookmark(taleId: number, isBookmarked: boolean): Promise<void> {
    try {
      if (isBookmarked) {
        await api.post(`${endpoints.bookmarks}`, { taleId });
      } else {
        await api.delete(`${endpoints.bookmarks}`, { data: { taleId } });
      }
    } catch (error) {
      console.error(`책 ${taleId} 북마크 토글 실패:`, error);
      throw error;
    }
  },

  async getBookmarks(): Promise<number[]> {
    try {
      const res = await api.get<{ content: Array<{ taleId: number }> }>(
        `${endpoints.bookmarks}`
      );
      return res.data.content?.map((b) => b.taleId) ?? [];
    } catch (error) {
      console.error("북마크 목록 조회 실패:", error);
      return [];
    }
  },

  /**
   * 책 칭찬하기 (추후 구현)
   * @param taleId 동화 ID
   */
  async praiseBook(taleId: number): Promise<void> {
    try {
      // TODO: 실제 칭찬 API 엔드포인트로 교체
      console.log(`책 ${taleId} 칭찬하기`);
      // await api.post(`${endpoints.tales}/${taleId}/praise`);
    } catch (error) {
      console.error(`책 ${taleId} 칭찬하기 실패:`, error);
      throw error;
    }
  },

  /**
   * 책 공유하기 (추후 구현)
   * @param taleId 동화 ID
   */
  async shareBook(taleId: number): Promise<string> {
    try {
      // TODO: 실제 공유 API 엔드포인트로 교체
      console.log(`책 ${taleId} 공유하기`);
      // const response = await api.get(`${endpoints.tales}/${taleId}/share`);
      // return response.data.shareUrl;
      return `${window.location.origin}/books/${taleId}`;
    } catch (error) {
      console.error(`책 ${taleId} 공유하기 실패:`, error);
      throw error;
    }
  },
};
