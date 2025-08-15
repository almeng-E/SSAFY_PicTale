// 공통 API 설정 및 URL 유틸

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api/v1";

export const endpoints = {
  words: "/words",
  tales: "/tales",
  users: "/users",
  reports: "/reports"
} as const;

export const buildUrl = (path: string) => `${API_BASE_URL}${path}`;
