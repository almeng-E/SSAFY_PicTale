import api from "../config/axiosInstance";
import { endpoints } from "../config/api";

// =================== 타입 정의 ===================
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
}

export interface RegisterRequest {
  email: string;
  kakaoId?: string; // 카카오 로그인 시 사용
  googleId?: string; // 구글 로그인 시 사용
  oauthProvider?: "kakao" | "google"; // OAuth 제공자
  password: string;
  userName: string;
  nickname: string;
  birthday: string; // ISO 문자열
}

export interface OauthResponse {
  accessToken: string;
  refreshToken: string;
  email: string;
  kakaoId?: string; // 카카오 로그인 시 사용
  kakaoNickname?: string; // 카카오 닉네임
  googleId?: string; // 구글 로그인 시 사용
  googleNickname?: string; // 구글 닉네임
  oauthProvider?: "kakao" | "google"; // OAuth 제공자
  regist: boolean; // 회원가입 여부
}

export interface RegisterResponse {
  accessToken: string;
  refreshToken: string; // 백엔드가 반환하는 userId가 있다면
}

// 로그인
export const login = async (data: LoginRequest): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>(`${endpoints.auth}/login`, data);
  return response.data;
};

// 회원가입
export const registerUser = async (data: RegisterRequest): Promise<RegisterResponse> => {
  try {
    const response = await api.post<RegisterResponse>(`${endpoints.users}`, data);
    return response.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || "회원가입 실패");
    } else {
      throw new Error("서버와 연결할 수 없습니다.");
    }
  }
};

export const emailDuplicateCheck = async (email: string): Promise<boolean> => {
  try {
    // 서버가 boolean을 바로 반환한다고 가정. 아니라면 타입/처리 변경 필요
    const response = await api.post<boolean>(`${endpoints.emailVerification}`, { email });
    return response.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data?.message ?? "이메일 중복 확인 실패");
    } else {
      throw new Error("서버와 연결할 수 없습니다.");
    }
  }
};

export const emailVerification = async (payload: { email: string; token: string }): Promise<void> => {
  try {
    // verify 엔드포인트로 이메일+토큰 전송
    await api.post<void>(`${endpoints.emailVerification}/verify`, payload);
    return;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data?.message ?? "코드가 유효하지 않습니다.");
    } else {
      throw new Error("서버와 연결할 수 없습니다.");
    }
  }
};


export const checkNicknameDuplicate = async (nickname: string): Promise<boolean> => {
  try {
    const response = await api.post<boolean>(`${endpoints.users}/check-nickname`, { nickname });
    return response.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data?.message ?? "코드가 유효하지 않습니다.");
    } else {
      throw new Error("서버와 연결할 수 없습니다.");
    }
  }
};

export const KakaoOAuthLogin = async (code: string): Promise<OauthResponse> => {
  try {
    const response = await api.post<OauthResponse>(`${endpoints.oauth}/kakao/login`,{ code });
    return response.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data?.message ?? "카카오 로그인 실패");
    } else {
      throw new Error("서버와 연결할 수 없습니다.");
    }
  }
}

export const GoogleOAuthLogin = async (code: string): Promise<OauthResponse> => {
  try {
    const response = await api.post<OauthResponse>(`${endpoints.oauth}/google/login`, { code });
    return response.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data?.message ?? "구글 로그인 실패");
    } else {
      throw new Error("서버와 연결할 수 없습니다.");
    }
  }
}

export const KakaoOAuthRegister = async (data: RegisterRequest): Promise<LoginResponse> => {
  try {
    const response = await api.post<LoginResponse>(`${endpoints.oauth}/kakao/regist`, data);
    return response.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data?.message ?? "회원가입 실패");
    } else {
      throw new Error("서버와 연결할 수 없습니다.");
    }
  }
}

export const GoogleOAuthRegister = async (data: RegisterRequest): Promise<LoginResponse> => {
  try {
    const response = await api.post<LoginResponse>(`${endpoints.oauth}/google/regist`, data);
    return response.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data?.message ?? "회원가입 실패");
    } else {
      throw new Error("서버와 연결할 수 없습니다.");
    }
  }
}