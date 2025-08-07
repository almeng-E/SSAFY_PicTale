export interface BackgroundData {
  place_id: number;
  subject_id: number;
  place_name: string;
  place_name_kr: string;
  img: string;
}

export const BACKGROUNDS: BackgroundData[] = [
  // 일상 (subject_id: 1) 관련 배경
  {
    place_id: 1,
    subject_id: 1,
    place_name: "house",
    place_name_kr: "집",
    img: "https://via.placeholder.com/150x150/87CEEB/000000?text=집", // 임시 테스트용
  },
  {
    place_id: 2,
    subject_id: 1,
    place_name: "kindergarden",
    place_name_kr: "유치원",
    img: "/assets/backgrounds/stories/kindergarden_noon.png",
  },
  {
    place_id: 3,
    subject_id: 1,
    place_name: "library",
    place_name_kr: "도서관",
    img: "/assets/backgrounds/stories/library_noon.png",
  },
  {
    place_id: 4,
    subject_id: 1,
    place_name: "playground",
    place_name_kr: "놀이터",
    img: "/assets/backgrounds/stories/playground_noon.png",
  },
  {
    place_id: 5,
    subject_id: 1,
    place_name: "country",
    place_name_kr: "시골",
    img: "/assets/backgrounds/stories/country_noon.png",
  },
  {
    place_id: 6,
    subject_id: 1,
    place_name: "city",
    place_name_kr: "도시",
    img: "/assets/backgrounds/stories/city_noon.png",
  },
  {
    place_id: 7,
    subject_id: 1,
    place_name: "restaurant",
    place_name_kr: "식당",
    img: "/assets/backgrounds/stories/restaurant_noon.png",
  },
  {
    place_id: 8,
    subject_id: 1,
    place_name: "road",
    place_name_kr: "길",
    img: "/assets/backgrounds/stories/road_noon.png",
  },
  // 자연 (subject_id: 2) 관련 배경
  {
    place_id: 9,
    subject_id: 2,
    place_name: "forest",
    place_name_kr: "산/숲",
    img: "/assets/backgrounds/stories/forest_noon.png",
  },
  {
    place_id: 10,
    subject_id: 2,
    place_name: "sea",
    place_name_kr: "바다",
    img: "/assets/backgrounds/stories/sea_noon.png",
  },
  {
    place_id: 11,
    subject_id: 2,
    place_name: "river-lake",
    place_name_kr: "강/호수",
    img: "/assets/backgrounds/stories/river-lake_noon.png",
  },
  // 판타지 (subject_id: 3) 관련 배경
  {
    place_id: 12,
    subject_id: 3,
    place_name: "under-sea",
    place_name_kr: "바닷속",
    img: "/assets/backgrounds/stories/under-sea_noon.png",
  },
  {
    place_id: 13,
    subject_id: 3,
    place_name: "universe",
    place_name_kr: "우주",
    img: "/assets/backgrounds/stories/universe_noon.png",
  },
  {
    place_id: 14,
    subject_id: 3,
    place_name: "sky",
    place_name_kr: "하늘 (구름 위)",
    img: "/assets/backgrounds/stories/sky_noon.png",
  },
  {
    place_id: 15,
    subject_id: 3,
    place_name: "palace",
    place_name_kr: "성 (궁전)",
    img: "/assets/backgrounds/stories/palace_noon.png",
  },
  {
    place_id: 16,
    subject_id: 3,
    place_name: "candy-house",
    place_name_kr: "과자 집",
    img: "/assets/backgrounds/stories/candy-house_noon.png",
  },
  {
    place_id: 17,
    subject_id: 3,
    place_name: "witch-house",
    place_name_kr: "마녀 집",
    img: "/assets/backgrounds/stories/witch-house_noon.png",
  },
  {
    place_id: 18,
    subject_id: 3,
    place_name: "fairy-forest",
    place_name_kr: "요정 숲",
    img: "/assets/backgrounds/stories/fairy-forest_noon.png",
  },
  {
    place_id: 19,
    subject_id: 3,
    place_name: "dinosaur",
    place_name_kr: "공룡세계",
    img: "/assets/backgrounds/stories/dinosaur_noon.png",
  },
  {
    place_id: 20,
    subject_id: 3,
    place_name: "stage",
    place_name_kr: "무도회",
    img: "/assets/backgrounds/stories/stage_noon.png",
  },
  {
    place_id: 21,
    subject_id: 3,
    place_name: "chosun",
    place_name_kr: "조선시대",
    img: "/assets/backgrounds/stories/chosun_noon.png",
  },
  // 과학기술 (subject_id: 4) 관련 배경
  {
    place_id: 22,
    subject_id: 4,
    place_name: "robot-village",
    place_name_kr: "로봇 마을",
    img: "/assets/backgrounds/stories/robot-village_noon.png",
  },
  {
    place_id: 23,
    subject_id: 4,
    place_name: "future-city",
    place_name_kr: "미래 도시",
    img: "/assets/backgrounds/stories/future-city_noon.png",
  },
  {
    place_id: 24,
    subject_id: 4,
    place_name: "universe",
    place_name_kr: "우주",
    img: "/assets/backgrounds/stories/universe_noon.png",
  },
  {
    place_id: 25,
    subject_id: 4,
    place_name: "alien-planet",
    place_name_kr: "외계 행성",
    img: "/assets/backgrounds/stories/alien-planet_noon.png",
  },
  // 모험 (subject_id: 5) 관련 배경
  {
    place_id: 26,
    subject_id: 5,
    place_name: "polar-region",
    place_name_kr: "남극/북극",
    img: "/assets/backgrounds/stories/polar-region_noon.png",
  },
  {
    place_id: 27,
    subject_id: 5,
    place_name: "desert",
    place_name_kr: "사막",
    img: "/assets/backgrounds/stories/desert_noon.png",
  },
  {
    place_id: 28,
    subject_id: 5,
    place_name: "jungle",
    place_name_kr: "정글",
    img: "/assets/backgrounds/stories/jungle_noon.png",
  },
  {
    place_id: 29,
    subject_id: 5,
    place_name: "pirate-ship",
    place_name_kr: "해적선",
    img: "/assets/backgrounds/stories/pirate-ship_noon.png",
  },
  {
    place_id: 30,
    subject_id: 5,
    place_name: "treasure-island",
    place_name_kr: "보물섬",
    img: "/assets/backgrounds/stories/treasure-island_noon.png",
  },
];
