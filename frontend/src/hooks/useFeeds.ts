import { useState, useEffect, useCallback } from "react";
import { fetchTales } from "../services/feed.service";
import type { FetchTalesParams, TalesPageResponse, TaleResponseDto } from "../services/feed.service";


export interface UseTalesResult {
  tales: TaleResponseDto[];
  totalElements: number;
  totalPages: number;
  page: number;
  size: number;
  loading: boolean;
  error: Error | null;
  setPage: (page: number) => void;
  setSize: (size: number) => void;
  setSort: (sort: FetchTalesParams["sort"]) => void;
  setSubjectId: (subject_id: number | undefined) => void;
  refetch: () => void;
}

export function useFeed(initialParams?: Partial<FetchTalesParams>): UseTalesResult {
  const [tales, setTales] = useState<TaleResponseDto[]>([]);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [page, setPage] = useState(initialParams?.page ?? 1);
  const [size, setSize] = useState(initialParams?.size ?? 4);
  const [sort, setSort] = useState<FetchTalesParams["sort"]>(initialParams?.sort ?? undefined);
  const [subject_id, setSubjectId] = useState<number | undefined>(initialParams?.subject_id);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const loadTales = useCallback(() => {
    setLoading(true);
    setError(null);

    fetchTales({ page, size, sort, subject_id })
      .then((res) => {
        console.log("API 응답:", res.data); // ← 응답 전체 확인
        setTales(res.data.content);
        setTotalElements(res.data.totalElements);
        setTotalPages(res.data.totalPages);
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [page, size, sort, subject_id]);

  // 초기 렌더 및 의존성 변경시 재호출
  useEffect(() => {
    loadTales();
    console.log("=================",totalPages);
  }, [loadTales]);

  return {
    tales,
    totalElements,
    totalPages,
    page,
    size,
    loading,
    error,
    setPage,
    setSize,
    setSort,
    setSubjectId,
    refetch: loadTales,
  };
}
