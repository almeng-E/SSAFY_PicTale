// 모든 배경 이미지들을 import (실제 존재하는 파일들만)
import houseNoon from "../assets/backgrounds/stories/house_noon.png";
import kindergardenNoon from "../assets/backgrounds/stories/kindergarden_noon.png";
import libraryNoon from "../assets/backgrounds/stories/library_noon.png";
import playgroundNoon from "../assets/backgrounds/stories/playground_noon.png";
import countryNoon from "../assets/backgrounds/stories/country_noon.png";
import cityNoon from "../assets/backgrounds/stories/city_noon.png";
import restaurantNoon from "../assets/backgrounds/stories/restaurant_noon.png";
import roadNoon from "../assets/backgrounds/stories/road_noon.png";
import forestNoon from "../assets/backgrounds/stories/forest_noon.png";
import seaNoon from "../assets/backgrounds/stories/sea_noon.png";
import lakeNoon from "../assets/backgrounds/stories/lake_noon.png"; // river-lake 대신 lake
import underSeaNoon from "../assets/backgrounds/stories/under-sea_noon.png";
import universeNoon from "../assets/backgrounds/stories/universe_noon.png";
import skyNoon from "../assets/backgrounds/stories/sky_noon.png";
import palaceNoon from "../assets/backgrounds/stories/palace_noon.png";
import candyHouseNoon from "../assets/backgrounds/stories/candy-house_noon.png";
import witchHouseNoon from "../assets/backgrounds/stories/witch-house_noon.png";
import fairyForestNoon from "../assets/backgrounds/stories/fairy-forest_noon.png";
import dinosaurNoon from "../assets/backgrounds/stories/dinosaur_noon.png";
import stageNoon from "../assets/backgrounds/stories/stage_noon.png";
import chosunNoon from "../assets/backgrounds/stories/chosun_noon.png";
import robotVillageNoon from "../assets/backgrounds/stories/robot-village_noon.png";
// future-city 파일이 없으므로 제거
import alienPlanetNoon from "../assets/backgrounds/stories/alien-planet_noon.png";
import polarRegionNoon from "../assets/backgrounds/stories/polar-region_noon.png";
import desertNoon from "../assets/backgrounds/stories/desert_noon.png";
import jungleNoon from "../assets/backgrounds/stories/jungle_noon.png";
import pirateShipNoon from "../assets/backgrounds/stories/pirate-ship_noon.png";
import treasureIslandNoon from "../assets/backgrounds/stories/treasure-island_noon.png";

// place_name을 키로 하는 이미지 매핑 객체 (실제 존재하는 파일들만)
export const storyImages: Record<string, string> = {
  house: houseNoon,
  kindergarden: kindergardenNoon,
  library: libraryNoon,
  playground: playgroundNoon,
  country: countryNoon,
  city: cityNoon,
  restaurant: restaurantNoon,
  road: roadNoon,
  forest: forestNoon,
  sea: seaNoon,
  "river-lake": lakeNoon, // lake 파일을 river-lake 키로 매핑
  "under-sea": underSeaNoon,
  universe: universeNoon,
  sky: skyNoon,
  palace: palaceNoon,
  "candy-house": candyHouseNoon,
  "witch-house": witchHouseNoon,
  "fairy-forest": fairyForestNoon,
  dinosaur: dinosaurNoon,
  stage: stageNoon,
  chosun: chosunNoon,
  "robot-village": robotVillageNoon,
  // future-city는 파일이 없으므로 빈 문자열 또는 대체 이미지
  "future-city": cityNoon, // 임시로 city 이미지 사용
  "alien-planet": alienPlanetNoon,
  "polar-region": polarRegionNoon,
  desert: desertNoon,
  jungle: jungleNoon,
  "pirate-ship": pirateShipNoon,
  "treasure-island": treasureIslandNoon,
};

// 이미지 경로를 가져오는 헬퍼 함수
export const getStoryImage = (placeName: string): string => {
  return storyImages[placeName] || "";
};
