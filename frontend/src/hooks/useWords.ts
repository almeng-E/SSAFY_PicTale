import { useEffect, useMemo, useState } from "react";
import { WordsService, mapWordDtoToUI } from "../services/words.service";
import type { WordData } from "../types/words";
import { applyUIProps } from "../data";

export type WordGroupCode = 1 | 2 | 3 | 4; // 1: 등장인물, 2: 감정, 3: 사물, 4: 행동

export interface UseWordsOptions {
  wordGroupId?: WordGroupCode; // 없으면 전체 조회
  immediate?: boolean; // 초기 로드 여부
}

export interface UseWordsState {
  data: WordData[];
  loading: boolean;
  error: string | null;
  refetch: (next?: { wordGroupId?: WordGroupCode }) => Promise<void>;
}

export function useWords(options: UseWordsOptions = {}): UseWordsState {
  const { wordGroupId, immediate = true } = options;
  const [data, setData] = useState<WordData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetcher = useMemo(
    () => async (params?: { wordGroupId?: WordGroupCode }) => {
      setLoading(true);
      setError(null);
      try {
        const gid = params?.wordGroupId ?? wordGroupId;
        const raw = gid
          ? await WordsService.getByGroupId(gid)
          : await WordsService.getAll();
        const mapped = raw.map(mapWordDtoToUI);
        const withUI = applyUIProps(mapped);
        setData(withUI);
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : "알 수 없는 에러";
        setError(msg);
      } finally {
        setLoading(false);
      }
    },
    [wordGroupId]
  );

  useEffect(() => {
    if (immediate) {
      fetcher();
    }
  }, [immediate, fetcher]);

  return {
    data,
    loading,
    error,
    refetch: fetcher,
  };
}
