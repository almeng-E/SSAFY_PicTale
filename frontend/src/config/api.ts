// 공통 API 설정 및 URL 유틸

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api/v1";

export const endpoints = {
  words: "/words",
  tales: "/tales",
  talesImport: "/tales/import-and-create",
  talesCustomCover: "/tales/custom-cover",
  bookmarks: "/bookmarks",
  stickers: "/stickers",
  reactions: "/reactions",
  users: "/users",
  reports: "/reports",
  auth : "/auth",
  emailVerification: "/validate-email",
  follows: "/follows",
  oauth: "/oauth",
} as const;

export const buildUrl = (path: string) => `${API_BASE_URL}${path}`;
