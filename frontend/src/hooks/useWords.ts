import { useEffect, useState, useCallback, useRef } from "react";
import { WordsService, mapWordDtoToUI } from "../services/words.service";
import type { WordData } from "../types/words";
import { applyUIProps } from "../data";

export type WordGroupCode = 1 | 2 | 3 | 4; // 1: 등장인물, 2: 감정, 3: 사물, 4: 행동

export interface UseWordsOptions {
  wordGroupId?: WordGroupCode; // 없으면 전체 조회
  immediate?: boolean; // 초기 로드 여부
  checkUserImages?: boolean; // 사용자 이미지 확인 여부 (기본 true)
  cacheTime?: number; // 캐시 유지 시간 (밀리초, 기본 5분)
}

export interface UseWordsState {
  data: WordData[];
  loading: boolean;
  error: string | null;
  refetch: (next?: { wordGroupId?: WordGroupCode }) => Promise<void>;
  imageCheckProgress: number; // 이미지 체크 진행률 (0-100)
  refreshWord: (wordId: number) => Promise<void>; // 특정 단어만 부분 새로고침
}

// 전역 캐시 저장소
interface CacheEntry {
  data: WordData[];
  timestamp: number;
  wordGroupId?: WordGroupCode;
}

const wordsCache = new Map<string, CacheEntry>();
const DEFAULT_CACHE_TIME = 5 * 60 * 1000; // 5분

// 캐시 키 생성 함수
const getCacheKey = (wordGroupId?: WordGroupCode): string => {
  return wordGroupId ? `group_${wordGroupId}` : "all";
};

// 캐시에서 데이터 가져오기
const getCachedData = (
  wordGroupId?: WordGroupCode,
  cacheTime = DEFAULT_CACHE_TIME
): WordData[] | null => {
  const key = getCacheKey(wordGroupId);
  const cached = wordsCache.get(key);

  if (!cached) return null;

  const now = Date.now();
  if (now - cached.timestamp > cacheTime) {
    wordsCache.delete(key);
    return null;
  }

  return cached.data;
};

// 캐시에 데이터 저장
const setCachedData = (
  wordGroupId: WordGroupCode | undefined,
  data: WordData[]
): void => {
  const key = getCacheKey(wordGroupId);
  wordsCache.set(key, {
    data,
    timestamp: Date.now(),
    wordGroupId,
  });
};

export function useWords(options: UseWordsOptions = {}): UseWordsState {
  const {
    wordGroupId,
    immediate = true,
    checkUserImages = true,
    cacheTime = DEFAULT_CACHE_TIME,
  } = options;

  const [data, setData] = useState<WordData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [imageCheckProgress, setImageCheckProgress] = useState<number>(0);

  // 첫 로드 시에만 캐시 확인
  const initialLoadRef = useRef(false);

  // 개별 단어의 사용자 이미지 확인
  const checkWordUserImage = async (
    wordId: number
  ): Promise<{
    userDrawnImage: string | null;
    hasUserImage: boolean;
  }> => {
    try {
      const wordDetail = await WordsService.getWordById(wordId);
      if (wordDetail.wordImage && wordDetail.wordImage.length > 0) {
        // 배열의 마지막(최신) 이미지 사용
        const latestImage =
          wordDetail.wordImage[wordDetail.wordImage.length - 1];
        return {
          userDrawnImage: latestImage.img,
          hasUserImage: true,
        };
      } else {
        return {
          userDrawnImage: null,
          hasUserImage: false,
        };
      }
    } catch (error) {
      // 403 에러나 기타 에러 시 이미지 없음으로 처리
      console.warn(`단어 ID ${wordId}의 이미지 조회 실패:`, error);
      return {
        userDrawnImage: null,
        hasUserImage: false,
      };
    }
  };

  const fetcher = useCallback(
    async (params?: { wordGroupId?: WordGroupCode; forceReload?: boolean }) => {
      const targetGroupId = params?.wordGroupId ?? wordGroupId;
      const forceReload = params?.forceReload ?? false;

      // 강제 새로고침이 아닌 경우 캐시 확인
      if (!forceReload) {
        const cachedData = getCachedData(targetGroupId, cacheTime);
        if (cachedData) {
          setData(cachedData);
          setError(null);
          setImageCheckProgress(100);
          return;
        }
      }

      setLoading(true);
      setError(null);
      setImageCheckProgress(0);

      try {
        const raw = targetGroupId
          ? await WordsService.getByGroupId(targetGroupId)
          : await WordsService.getAll();
        const mapped = raw.map(mapWordDtoToUI);
        const baseWithUI = applyUIProps(mapped);

        // 사용자 이미지 확인이 활성화된 경우
        if (checkUserImages && baseWithUI.length > 0) {
          const total = baseWithUI.length;
          const withImageInfo: WordData[] = [];

          // 각 단어별로 사용자 이미지 확인
          for (let i = 0; i < baseWithUI.length; i++) {
            const word = baseWithUI[i];
            const imageInfo = await checkWordUserImage(word.wordId);

            withImageInfo.push({
              ...word,
              userDrawnImage: imageInfo.userDrawnImage,
              hasUserImage: imageInfo.hasUserImage,
            });

            // 진행률 업데이트
            setImageCheckProgress(Math.round(((i + 1) / total) * 100));
          }

          setData(withImageInfo);
          setCachedData(targetGroupId, withImageInfo);
        } else {
          setData(baseWithUI);
          setCachedData(targetGroupId, baseWithUI);
        }
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : "알 수 없는 에러";
        setError(msg);
      } finally {
        setLoading(false);
        setImageCheckProgress(100);
      }
    },
    [wordGroupId, checkUserImages, cacheTime]
  );

  useEffect(() => {
    if (immediate) {
      // 첫 로드에서만 캐시 확인
      if (!initialLoadRef.current) {
        initialLoadRef.current = true;
        fetcher();
      } else {
        // 이후 로드에서는 강제 새로고침
        fetcher({ forceReload: true });
      }
    }
  }, [immediate, fetcher]);

  // immediate=false 인 경우, 캐시가 있으면 그것만 반영하고,
  // 캐시가 없을 때에만 첫 1회 네트워크 호출 수행
  useEffect(() => {
    if (!immediate && !initialLoadRef.current) {
      const cached = getCachedData(wordGroupId, cacheTime);
      if (cached) {
        setData(cached);
        setError(null);
        setImageCheckProgress(100);
        return;
      }
      // 캐시가 없으면 첫 1회만 서버 호출
      initialLoadRef.current = true;
      fetcher({ forceReload: true });
    }
  }, [immediate, wordGroupId, cacheTime, fetcher]);

  // 명시적 새로고침 함수 (항상 서버에서 최신 데이터 가져옴)
  const refetchWithForce = useCallback(
    (params?: { wordGroupId?: WordGroupCode }) => {
      return fetcher({ ...params, forceReload: true });
    },
    [fetcher]
  );

  // 특정 단어만 부분 새로고침 (빠른 UX)
  const refreshWord = useCallback(
    async (wordId: number) => {
      try {
        const detail = await WordsService.getWordById(wordId);
        const latest =
          detail.wordImage && detail.wordImage.length > 0
            ? detail.wordImage[detail.wordImage.length - 1]
            : null;

        setData((prev) => {
          const updated = prev.map((w) =>
            w.wordId === wordId
              ? {
                  ...w,
                  imgUrl: latest ? latest.img : null,
                  userDrawnImage: latest ? latest.img : null,
                  hasUserImage: !!latest,
                }
              : w
          );
          setCachedData(wordGroupId, updated as WordData[]);
          return updated;
        });
      } catch (e) {
        console.warn("refreshWord 실패:", e);
      }
    },
    [wordGroupId]
  );

  return {
    data,
    loading,
    error,
    refetch: refetchWithForce,
    imageCheckProgress,
    refreshWord,
  };
}

// 캐시 관리 유틸리티 함수들
export const WordsCache = {
  // 특정 그룹의 캐시 삭제
  clearGroup: (wordGroupId?: WordGroupCode) => {
    const key = getCacheKey(wordGroupId);
    wordsCache.delete(key);
  },

  // 모든 캐시 삭제
  clearAll: () => {
    wordsCache.clear();
  },

  // 캐시 상태 확인
  getStatus: () => {
    const entries: Array<{ key: string; size: number; age: number }> = [];
    const now = Date.now();

    for (const [key, entry] of wordsCache.entries()) {
      entries.push({
        key,
        size: entry.data.length,
        age: Math.round((now - entry.timestamp) / 1000), // 초 단위
      });
    }

    return entries;
  },
};
