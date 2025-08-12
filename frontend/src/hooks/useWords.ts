import { useEffect, useMemo, useState } from "react";
import { WordsService, mapWordDtoToUI } from "../services/words.service";
import type { WordData } from "../types/words";
import { applyUIProps } from "../data";

export type WordGroupCode = 1 | 2 | 3 | 4; // 1: 등장인물, 2: 감정, 3: 사물, 4: 행동

export interface UseWordsOptions {
  wordGroupId?: WordGroupCode; // 없으면 전체 조회
  immediate?: boolean; // 초기 로드 여부
  checkUserImages?: boolean; // 사용자 이미지 확인 여부 (기본 true)
}

export interface UseWordsState {
  data: WordData[];
  loading: boolean;
  error: string | null;
  refetch: (next?: { wordGroupId?: WordGroupCode }) => Promise<void>;
  imageCheckProgress: number; // 이미지 체크 진행률 (0-100)
}

export function useWords(options: UseWordsOptions = {}): UseWordsState {
  const { wordGroupId, immediate = true, checkUserImages = true } = options;
  const [data, setData] = useState<WordData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [imageCheckProgress, setImageCheckProgress] = useState<number>(0);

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

  const fetcher = useMemo(
    () => async (params?: { wordGroupId?: WordGroupCode }) => {
      setLoading(true);
      setError(null);
      setImageCheckProgress(0);

      try {
        const gid = params?.wordGroupId ?? wordGroupId;
        const raw = gid
          ? await WordsService.getByGroupId(gid)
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
        } else {
          setData(baseWithUI);
        }
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : "알 수 없는 에러";
        setError(msg);
      } finally {
        setLoading(false);
        setImageCheckProgress(100);
      }
    },
    [wordGroupId, checkUserImages]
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
    imageCheckProgress,
  };
}
