import api from "../config/axiosInstance";
import { endpoints } from "../config/api";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  email: string;
  nickname: string;
  accessToken: string;
  refreshToken: string;
}

// 요청 body를 바로 전달
export const login = (data: LoginRequest) => {
  return api.post<LoginResponse>(`${endpoints.auth}/login`, data);
};