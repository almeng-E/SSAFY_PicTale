// 스토리 선택 관련 데이터 타입들

export interface SubjectData {
  id: string;
  label: string;
  backgroundColor: string;
  placeholder: string;
}

export interface BackgroundData {
  id: number;
  text: string;
  emoji: string;
  backgroundColor: string;
}

export interface CharacterData {
  id: number;
  text: string;
  image: string | null;
}

export interface ObjectData {
  id: number;
  text: string;
  emoji: string;
  backgroundColor: string;
}

export interface EmotionData {
  id: number;
  text: string;
  emoji: string;
  backgroundColor: string;
}

export interface ActionData {
  id: number;
  text: string;
  emoji: string;
  backgroundColor: string;
}
