import { endpoints } from "../config/api";
import { http } from "./http";

// 백엔드 응답 타입
export interface WordGroupDto {
  wordGroupId: number;
  wordGroup: string;
}

export interface WordDto {
  wordId: number;
  word: string; // 백엔드 필드명
  wordGroup: WordGroupDto;
  wordImage: string | null; // URL or null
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
  return {
    wordId: dto.wordId,
    wordText: dto.word,
    imgUrl: dto.wordImage,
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
};
