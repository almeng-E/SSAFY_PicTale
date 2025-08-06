export interface StorySelections {
  subject?: {
    id: string;
    label: string;
    backgroundColor: string;
    placeholder: string;
  };
  character?: {
    id: number;
    text: string;
    image: string | null;
  };
  background?: {
    id: number;
    text: string;
    emoji: string;
    backgroundColor: string;
  };
  timeline?: {
    id: number;
    text: string;
    emoji: string;
    backgroundColor: string;
  };
  // 추후 확장을 위한 다른 선택 항목들
  // emotion?: any;
  // object?: any;
  // action?: any;
}
