import api from "../config/axiosInstance"; // axios 인스턴스가 이미 구성되어 있다고 가정
import { endpoints } from "../config/api";
export interface RegisterRequest {
  email: string;
  password: string;
  userName: string;
  nickname: string;
  birthday: string; // ISO 문자열
}

export interface RegisterResponse {
  message: string;
  userId?: string; // 백엔드가 반환하는 userId가 있다면
}

export const registerUser = async (data: RegisterRequest): Promise<RegisterResponse> => {
  try {
    const response = await api.post<RegisterResponse>(`${endpoints.users}/register`, data);
    return response.data;
  } catch (error: any) {
    // 에러 처리: 필요시 커스텀 처리 가능
    if (error.response) {
      throw new Error(error.response.data.message || "회원가입 실패");
    } else {
      throw new Error("서버와 연결할 수 없습니다.");
    }
  }
};