// 모든 스토리 데이터를 한 곳에서 import할 수 있도록 하는 통합 export 파일

export { SUBJECTS } from "./subjects";
export { BACKGROUNDS } from "./backgrounds";
export type { BackgroundData } from "./backgrounds";
export { CHARACTERS } from "./characters";
export { OBJECTS } from "./objects";
export { EMOTIONS } from "./emotions";
export { ACTIONS } from "./actions";

// 유틸리티 함수들
export {
  getUIProps,
  applyUIProps,
  getActionWithUI,
  getCharacterWithUI,
  getEmotionWithUI,
  getObjectWithUI,
} from "./utils";

export type {
  SubjectData,
  CharacterData,
  ObjectData,
  EmotionData,
  ActionData,
  WordData,
} from "../types/words";
