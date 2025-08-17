import axios from "axios";
import { loadingManager } from "../utils/loadingManager";

// Vite 개발 서버 프록시 설정을 사용하여 API 요청을 처리합니다.
// const api = axios.create({
//   baseURL: "/api/v1", // Vite 개발 서버 프록시가 타겟 서버로 요청을 전달해줌
//   headers: {
//     "Content-Type": "application/json",
//   },
//   withCredentials: true, // 쿠키 기반 인증 필요시 true (필요 없으면 제거)
// });

const api = axios.create({
  baseURL: "/api", 
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // 백엔드가 쿠키 기반 인증이면 true (필요에 따라 변경)
});

api.interceptors.request.use((config) => {
  loadingManager.show();
  
  const token = localStorage.getItem("accessToken");
  if (token && config.url !== "/auth/login" && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
  },
  (error) => {
    loadingManager.hide();
    return Promise.reject(error);
  }
);

// 응답 인터셉터 (401 처리 등)
api.interceptors.response.use(
  (res) => {
    loadingManager.hide();
    return res;
  },
  (err) => {
    loadingManager.hide();
    // 예: 인증 에러 자동 처리(리프레시 토큰 로직 등을 추가 가능)
    return Promise.reject(err);
  }
);

export default api;