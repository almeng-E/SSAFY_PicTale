import type { WordData } from "../types/words";

// imgUrl 여부에 따라 backgroundColor를 계산하는 유틸리티 함수
export const getUIProps = (wordData: WordData) => {
  const hasImage = wordData.imgUrl !== null;

  return {
    ...wordData,
    backgroundColor: hasImage ? "lightblue" : "grey",
  };
};

// 배열 전체에 대해 UI props를 적용하는 함수
export const applyUIProps = <T extends WordData>(wordDataArray: T[]): T[] => {
  return wordDataArray.map((item) => getUIProps(item) as T);
};
