import type { WordData } from "./types";

// imgUrl 여부에 따라 emoji와 backgroundColor를 계산하는 유틸리티 함수
export const getUIProps = (wordData: WordData) => {
  const hasImage = wordData.imgUrl !== null;

  return {
    ...wordData,
    emoji: hasImage ? "😊" : "😢",
    backgroundColor: hasImage ? "lightblue" : "grey",
  };
};

// 배열 전체에 대해 UI props를 적용하는 함수
export const applyUIProps = <T extends WordData>(wordDataArray: T[]): T[] => {
  return wordDataArray.map((item) => getUIProps(item) as T);
};

// 개별 카테고리별 UI props 적용 함수들
export const getActionWithUI = (action: WordData) => getUIProps(action);
export const getCharacterWithUI = (character: WordData) =>
  getUIProps(character);
export const getEmotionWithUI = (emotion: WordData) => getUIProps(emotion);
export const getObjectWithUI = (object: WordData) => getUIProps(object);
export const getBackgroundWithUI = (background: WordData) =>
  getUIProps(background);
