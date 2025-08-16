import api from "../config/axiosInstance";
import { endpoints } from "../config/api";

/**
 * 백엔드 API 응답 타입 정의
 */

export interface WordGroupDto {
  wordGroupId: number;
  wordGroup: string;
}

export interface WordDto {
  wordId: number;
  word: string; // 백엔드 필드명
  wordGroup: WordGroupDto;
  wordImage: WordImageDetailDto[] | null; // 배열 형태로 수정
}

// 개별 단어 이미지 정보 (새로운 API용)
export interface WordImageDetailDto {
  wordImageId: number;
  img: string;
  wordImageCaption: string;
}

// 개별 단어 상세 조회 응답 타입 (/words/{wordId})
export interface WordDetailDto {
  wordId: number;
  word: string;
  wordGroup: WordGroupDto;
  wordImage: WordImageDetailDto[] | null; // 배열 형태
}

// 프런트 앱에서 사용하는 통일된 타입 (src/types/words.ts의 WordData)
// 기존에 정의되어있는 타입 때문에 어쩔 수 없이 변환해야함
export interface WordDataUI {
  wordId: number;
  wordText: string;
  imgUrl: string | null;
  backgroundColor: string;
  // 사용자가 그린 이미지 정보 추가
  userDrawnImage?: string | null; // 사용자가 그린 이미지 URL
  hasUserImage?: boolean; // 사용자 이미지 존재 여부
}

// 카테고리 매핑
export const WORD_GROUP_MAP: Record<
  number,
  "character" | "emotion" | "object" | "action"
> = {
  1: "character",
  2: "emotion",
  3: "object",
  4: "action",
};

/**
 * DTO to UI Model 변환 함수
 * 백엔드 응답을 프론트엔드에서 사용하는 형태로 변환
 */
export const mapWordDtoToUI = (dto: WordDto): WordDataUI => {
  // wordImage 배열에서 가장 마지막(최신) 이미지를 가져오기
  const latestImage =
    dto.wordImage && dto.wordImage.length > 0
      ? dto.wordImage[dto.wordImage.length - 1]
      : null;

  return {
    wordId: dto.wordId,
    wordText: dto.word,
    imgUrl: latestImage ? latestImage.img : null,
    backgroundColor: "", // UI util에서 계산하거나 이후 개선
    userDrawnImage: null,
    hasUserImage: false,
  };
};

/**
 * Words API Service
 * 단어 관련 모든 API 호출을 담당
 */
export const WordsService = {
  /**
   * 전체 단어 목록 조회
   * @returns Promise<WordDto[]> 모든 단어 목록
   */
  async getAll(): Promise<WordDto[]> {
    try {
      const response = await api.get<WordDto[]>(endpoints.words);
      return response.data;
    } catch (error) {
      console.error("전체 단어 목록 조회 실패:", error);
      throw error;
    }
  },

  /**
   * 그룹별 단어 목록 조회
   * @param wordGroupId 단어 그룹 ID (1: 등장인물, 2: 감정, 3: 사물, 4: 행동)
   * @returns Promise<WordDto[]> 해당 그룹의 단어 목록
   */
  async getByGroupId(wordGroupId: number): Promise<WordDto[]> {
    try {
      const response = await api.get<WordDto[]>(endpoints.words, {
        params: { wordGroupId },
      });
      return response.data;
    } catch (error) {
      console.error(`그룹 ${wordGroupId} 단어 목록 조회 실패:`, error);
      throw error;
    }
  },

  /**
   * 개별 단어 상세 조회
   * @param wordId 단어 ID
   * @returns Promise<WordDetailDto> 단어 상세 정보
   */
  async getWordById(wordId: number): Promise<WordDetailDto> {
    try {
      const response = await api.get<WordDetailDto>(
        `${endpoints.words}/${wordId}`
      );
      return response.data;
    } catch (error) {
      console.error(`단어 ID ${wordId} 상세 조회 실패:`, error);
      throw error;
    }
  },

  /**
   * 단어 이미지 저장
   * @param wordId 단어 ID
   * @param imageBlob 이미지 블롭 데이터
   * @returns Promise<void>
   */
  async saveWordImage(wordId: number, imageBlob: Blob): Promise<void> {
    console.log("🚀 이미지 저장 시작:", {
      wordId,
      blobSize: imageBlob.size,
      blobType: imageBlob.type,
    });

    try {
      const formData = new FormData();
      formData.append("wordId", wordId.toString());
      formData.append("image", imageBlob, `word-${wordId}.png`);

      // FormData 내용 로깅
      console.log("📤 FormData 내용:");
      for (const [key, value] of formData.entries()) {
        console.log(`  ${key}:`, value);
      }

      await api.post<void>(`${endpoints.words}/images`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("✅ 이미지 저장 성공");
    } catch (error) {
      console.error("🔥 이미지 저장 실패:", error);
      throw error;
    }
  },

  /**
   * 단어 이미지 삭제
   * @param wordImageId 삭제할 단어 이미지 ID (가장 최신 이미지를 주로 사용)
   */
  async deleteWordImage(wordImageId: number): Promise<void> {
    try {
      await api.delete<void>(`${endpoints.words}/images`, {
        data: { wordImageId },
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("✅ 이미지 삭제 성공", { wordImageId });
    } catch (error) {
      console.error("🔥 이미지 삭제 실패:", error);
      throw error;
    }
  },

  /**
   * 해당 단어의 최신 이미지가 있으면 pop (삭제)
   * @param wordId 단어 ID
   * @returns 삭제 여부
   */
  async popLatestWordImage(wordId: number): Promise<boolean> {
    try {
      const detail = await this.getWordById(wordId);
      const latest =
        detail.wordImage && detail.wordImage.length > 0
          ? detail.wordImage[detail.wordImage.length - 1]
          : null;
      if (!latest) return false;
      await this.deleteWordImage(latest.wordImageId);
      return true;
    } catch (error) {
      console.error(`최신 이미지 pop 실패 (wordId=${wordId}):`, error);
      throw error;
    }
  },
};
