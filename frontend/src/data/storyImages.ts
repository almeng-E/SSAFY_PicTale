// 모든 배경 이미지들을 import (noon과 night 버전 모두)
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
import lakeNoon from "../assets/backgrounds/stories/lake_noon.png";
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
import alienPlanetNoon from "../assets/backgrounds/stories/alien-planet_noon.png";
import polarRegionNoon from "../assets/backgrounds/stories/polar-region_noon.png";
import desertNoon from "../assets/backgrounds/stories/desert_noon.png";
import jungleNoon from "../assets/backgrounds/stories/jungle_noon.png";
import pirateShipNoon from "../assets/backgrounds/stories/pirate-ship_noon.png";
import treasureIslandNoon from "../assets/backgrounds/stories/treasure-island_noon.png";

// Night 버전들
import kindergardenNight from "../assets/backgrounds/stories/kindergarden_night.png";
import libraryNight from "../assets/backgrounds/stories/library_night_dark.png";
import playgroundNight from "../assets/backgrounds/stories/playground_night.png";
import countryNight from "../assets/backgrounds/stories/country_night.png";
import cityNight from "../assets/backgrounds/stories/city_night.png";
import restaurantNight from "../assets/backgrounds/stories/restaurant_night.png";
import roadNight from "../assets/backgrounds/stories/road_night.png";
import forestNight from "../assets/backgrounds/stories/forest_night.png";
import seaNight from "../assets/backgrounds/stories/sea_night.png";
import lakeNight from "../assets/backgrounds/stories/lake_night.png";
import underSeaNight from "../assets/backgrounds/stories/under-sea_night.png";
import universeNight from "../assets/backgrounds/stories/universe_night.png";
import skyNight from "../assets/backgrounds/stories/sky_night.png";
import palaceNight from "../assets/backgrounds/stories/palace_night.png";
import candyHouseNight from "../assets/backgrounds/stories/candy-house_night.png";
import witchHouseNight from "../assets/backgrounds/stories/witch-house_night.png";
import fairyForestNight from "../assets/backgrounds/stories/fairy-forest_night.png";
import dinosaurNight from "../assets/backgrounds/stories/dinosaur_night.png";
import stageNight from "../assets/backgrounds/stories/stage_night.png";
import chosunNight from "../assets/backgrounds/stories/chosun_night.png";
import robotVillageNight from "../assets/backgrounds/stories/robot-village_night.png";
import alienPlanetNight from "../assets/backgrounds/stories/alien-planet_night.png";
import polarRegionNight from "../assets/backgrounds/stories/polar-region_night.png";
import desertNight from "../assets/backgrounds/stories/desert_night.png";
import jungleNight from "../assets/backgrounds/stories/jungle_night.png";
import pirateShipNight from "../assets/backgrounds/stories/pirate-ship_night.png";
import treasureIslandNight from "../assets/backgrounds/stories/treasure-island_night.png";

// place_name과 시간대를 결합하는 함수들과 매핑 객체
export const storyImages: Record<string, string> = {
  // Noon 버전들 - place_name을 키로 매핑
  house_noon: houseNoon,
  kindergarden_noon: kindergardenNoon,
  library_noon: libraryNoon,
  playground_noon: playgroundNoon,
  country_noon: countryNoon,
  city_noon: cityNoon,
  restaurant_noon: restaurantNoon,
  road_noon: roadNoon,
  forest_noon: forestNoon,
  sea_noon: seaNoon,
  "river-lake_noon": lakeNoon, // lake 파일을 river-lake 키로 매핑
  "under-sea_noon": underSeaNoon,
  universe_noon: universeNoon,
  sky_noon: skyNoon,
  palace_noon: palaceNoon,
  "candy-house_noon": candyHouseNoon,
  "witch-house_noon": witchHouseNoon,
  "fairy-forest_noon": fairyForestNoon,
  dinosaur_noon: dinosaurNoon,
  stage_noon: stageNoon,
  chosun_noon: chosunNoon,
  "robot-village_noon": robotVillageNoon,
  "future-city_noon": cityNoon, // 임시로 city 이미지 사용
  "alien-planet_noon": alienPlanetNoon,
  "polar-region_noon": polarRegionNoon,
  desert_noon: desertNoon,
  jungle_noon: jungleNoon,
  "pirate-ship_noon": pirateShipNoon,
  "treasure-island_noon": treasureIslandNoon,

  // Night 버전들
  house_night: houseNoon, // house_night 파일이 없으므로 noon 버전 사용
  kindergarden_night: kindergardenNight,
  library_night: libraryNight,
  playground_night: playgroundNight,
  country_night: countryNight,
  city_night: cityNight,
  restaurant_night: restaurantNight,
  road_night: roadNight,
  forest_night: forestNight,
  sea_night: seaNight,
  "river-lake_night": lakeNight, // lake_night 파일을 river-lake 키로 매핑
  "under-sea_night": underSeaNight,
  universe_night: universeNight,
  sky_night: skyNight,
  palace_night: palaceNight,
  "candy-house_night": candyHouseNight,
  "witch-house_night": witchHouseNight,
  "fairy-forest_night": fairyForestNight,
  dinosaur_night: dinosaurNight,
  stage_night: stageNight,
  chosun_night: chosunNight,
  "robot-village_night": robotVillageNight,
  "future-city_night": cityNight, // 임시로 city_night 이미지 사용
  "alien-planet_night": alienPlanetNight,
  "polar-region_night": polarRegionNight,
  desert_night: desertNight,
  jungle_night: jungleNight,
  "pirate-ship_night": pirateShipNight,
  "treasure-island_night": treasureIslandNight,
};

// 기존 함수 (호환성을 위해 유지, noon 버전 반환)
export const getStoryImage = (placeName: string): string => {
  return storyImages[`${placeName}_noon`] || "";
};

// 시간대를 포함하는 새로운 함수
export const getStoryImageWithTimeline = (
  placeName: string,
  timeline: "noon" | "night"
): string => {
  const key = `${placeName}_${timeline}`;
  return storyImages[key] || storyImages[`${placeName}_noon`] || "";
};
