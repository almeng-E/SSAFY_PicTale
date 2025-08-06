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
  object?: {
    id: number;
    text: string;
    emoji: string;
    backgroundColor: string;
  };
  emotion?: {
    id: number;
    text: string;
    emoji: string;
    backgroundColor: string;
  };
}
