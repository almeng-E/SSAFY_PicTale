import type { SubjectData } from "../types/words";

export const SUBJECTS: SubjectData[] = [
  {
    id: "daily",
    subject_id: 1,
    label: "일상",
    backgroundColor: "#FFE8E8", // 연분홍
    placeholder: "🏠",
  },
  {
    id: "nature",
    subject_id: 2,
    label: "자연",
    backgroundColor: "#E8F5E8", // 연초록
    placeholder: "🌳",
  },
  {
    id: "fantasy",
    subject_id: 3,
    label: "판타지",
    backgroundColor: "#E8D5FF", // 연보라
    placeholder: "🧙‍♂️",
  },
  {
    id: "science",
    subject_id: 4,
    label: "과학기술",
    backgroundColor: "#E8F5FF", // 연파랑
    placeholder: "🚀",
  },
  {
    id: "adventure",
    subject_id: 5,
    label: "모험",
    backgroundColor: "#FFF5E8", // 연주황
    placeholder: "⚔️",
  },
];
