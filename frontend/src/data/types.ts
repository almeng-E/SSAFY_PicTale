// 스토리 선택 관련 데이터 타입들

export interface SubjectData {
  id: string;
  label: string;
  backgroundColor: string;
  placeholder: string;
}

// 백엔드 통합을 위한 통일된 워드 데이터 구조
export interface WordData {
  wordId: number;
  wordText: string;
  imgUrl: string | null;
  // UI 렌더링을 위한 computed properties
  emoji: string;
  backgroundColor: string;
}

// 각 카테고리별 타입 (WordData 기반)
export type BackgroundData = WordData;

export type CharacterData = WordData;

export type ObjectData = WordData;

export type EmotionData = WordData;

export type ActionData = WordData;
