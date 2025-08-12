import { endpoints } from "../config/api";
import { http } from "./http";
import { getAuthToken } from "./auth";

// 백엔드 응답 타입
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
export interface WordDataUI {
  wordId: number;
  wordText: string;
  imgUrl: string | null;
  emoji: string;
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

// DTO -> UI 모델 변환
export function mapWordDtoToUI(dto: WordDto): WordDataUI {
  // wordImage 배열에서 가장 마지막(최신) 이미지를 가져오기
  const latestImage =
    dto.wordImage && dto.wordImage.length > 0
      ? dto.wordImage[dto.wordImage.length - 1]
      : null;

  return {
    wordId: dto.wordId,
    wordText: dto.word,
    imgUrl: latestImage ? latestImage.img : null,
    emoji: "", // UI util에서 계산하거나 이후 개선
    backgroundColor: "", // UI util에서 계산하거나 이후 개선
    userDrawnImage: null,
    hasUserImage: false,
  };
}

// 서비스 메서드들
export const WordsService = {
  // 전체 목록
  async getAll(): Promise<WordDto[]> {
    return http<WordDto[]>(endpoints.words, { method: "GET" });
  },
  // 그룹별 목록: /words?wordGroupId=1
  async getByGroupId(wordGroupId: number): Promise<WordDto[]> {
    return http<WordDto[], { wordGroupId: number }>(endpoints.words, {
      method: "GET",
      query: { wordGroupId },
    });
  },
  // 개별 단어 상세 조회: /words/{wordId}
  async getWordById(wordId: number): Promise<WordDetailDto> {
    return http<WordDetailDto>(`${endpoints.words}/${wordId}`, {
      method: "GET",
    });
  },

  // 이미지 저장: POST /words/images
  async saveWordImage(wordId: number, imageBlob: Blob): Promise<void> {
    console.log("🚀 저장 시작:", {
      wordId,
      blobSize: imageBlob.size,
      blobType: imageBlob.type,
    });

    // 🔍 인증 토큰 확인
    const authToken = getAuthToken();
    console.log("🔑 인증 토큰 상태:", {
      hasToken: !!authToken,
      tokenLength: authToken?.length || 0,
      tokenPreview: authToken ? `${authToken.substring(0, 10)}...` : null,
    });

    const formData = new FormData();
    formData.append("wordId", wordId.toString());
    // 파일명을 명시적으로 추가 (백엔드가 파일 파트로 인식하도록)
    formData.append("image", imageBlob, `word-${wordId}.png`);

    // FormData 내용 확인
    console.log("📤 FormData 내용:");
    for (const [key, value] of formData.entries()) {
      console.log(`  ${key}:`, value);
    }

    // http 서비스를 사용하여 일관성 있는 처리
    try {
      const result = await http<void>(`${endpoints.words}/images`, {
        method: "POST",
        body: formData,
        // FormData 사용 시 Content-Type 헤더는 http.ts에서 자동 처리
      });

      console.log("✅ 저장 성공:", result);
    } catch (error) {
      console.error("🔥 API 호출 에러:", error);
      throw error;
    }
  },
};
