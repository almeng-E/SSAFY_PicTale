import api from "../config/axiosInstance";
import { endpoints } from "../config/api";

// DTO: 요청 파라미터 타입
export interface FetchTalesParams {
  sort?: "popular" | "latest" | "following";
  subject_id?: number; // 1~5, undefined면 전체 1. 일상 2. 자연 3. 상상·환상(판타지) 4. 로봇·과학 5. 모험
  page?: number;
  size?: number;
}

// 그림책 단일 항목 DTO
export interface TaleResponseDto {
  taleId: number;
  taleTitle: string;
  taleCover: string | null;
  publish: boolean;
  taleSummary: string;
  taleDate: string; // LocalDateTime 문자열
  subjectName: string;
  nickname: string;
}

// 정렬 정보 DTO
export interface SortInfo {
  empty: boolean;
  sorted: boolean;
  unsorted: boolean;
}

// 페이지네이션 정보 DTO
export interface Pageable {
  pageNumber: number;
  pageSize: number;
  sort: SortInfo;
  offset: number;
  paged: boolean;
  unpaged: boolean;
}

// 전체 응답 DTO
export interface TalesPageResponse {
  content: TaleResponseDto[];
  pageable: Pageable;
  last: boolean;
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  sort: SortInfo;
  numberOfElements: number;
  first: boolean;
  empty: boolean;
}

export const fetchTales = (params: FetchTalesParams) => {
  return api.get<TalesPageResponse>(endpoints.bookmarks, { params });
};
