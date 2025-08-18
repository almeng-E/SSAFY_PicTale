import React, { createContext, useContext, useState, ReactNode } from "react";
import { useRegister } from "../hooks/useLogin";
import { useOAuthLoginRegister } from "../hooks/useOAuth";
import type {
  RegisterRequest,
  RegisterResponse,
  LoginResponse,
  OauthResponse,
  OauthProvider,
} from "../services/login.service";
import { useAuth } from "../contexts/AuthContext";
import api from "../config/axiosInstance";

interface RegistContextType {
  registerData: RegisterRequest;
  setRegisterData: React.Dispatch<React.SetStateAction<RegisterRequest>>;
  data: RegisterResponse | LoginResponse | OauthResponse | null;
  loading: boolean;
  error: string | null;

  register: (data?: RegisterRequest) => Promise<RegisterResponse>;
  oauthLogin: (provider: OauthProvider, code: string) => Promise<OauthResponse>;
  oauthRegister: (provider: OauthProvider, data: RegisterRequest) => Promise<LoginResponse>;
}

const RegistContext = createContext<RegistContextType | undefined>(undefined);

export const RegistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { execute: executeRegister, data: regData, loading: regLoading, error: regError } = useRegister();
  const { oauthLogin: rawOauthLogin, oauthRegister: rawOauthRegister, loading: oauthLoading, error: oauthError } =
    useOAuthLoginRegister();

  const { login: setAuthUser } = useAuth();

  const [registerData, setRegisterData] = useState<RegisterRequest>({
    email: "",
    password: "",
    userName: "",
    nickname: "",
    birthday: "",
    kakaoId: undefined,
    googleId: undefined,
    oauthProvider: undefined,
  });

  const [data, setData] = useState<RegisterResponse | LoginResponse | OauthResponse | null>(null);

  const persistTokensAndSetAuth = (payload: { accessToken?: string; refreshToken?: string } | null) => {
    if (!payload) return;
    const { accessToken, refreshToken } = payload;
    if (accessToken) {
      localStorage.setItem("accessToken", accessToken);
      // axios 인스턴스에 기본 Authorization 헤더 설정 (향후 요청에 자동 포함)
      try {
        api.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`;
      } catch {
        // api가 없거나 설정 불가인 경우 무시
      }
    }
    if (refreshToken) {
      localStorage.setItem("refreshToken", refreshToken);
    }

    // AuthContext에 로그인 정보 전달 (AuthContext의 시그니처에 맞게 필요 시 수정)
    try {
      // setAuthUser는 토큰 또는 유저 객체를 기대할 수 있으니, 일단 전체 payload 전달
      setAuthUser(payload as unknown as LoginResponse);
    } catch (e) {
      // 실패해도 앱이 죽지 않도록 안전하게 처리
      // console.warn("AuthContext 로그인 처리 실패:", e);
    }
  };

  const register = async (payload?: RegisterRequest): Promise<RegisterResponse> => {
    try {
      const res = await executeRegister(payload ?? registerData);
      setData(res);
      // RegisterResponse 타입에 accessToken/refreshToken이 있다고 가정하고 처리
      persistTokensAndSetAuth(res as unknown as { accessToken?: string; refreshToken?: string });
      return res;
    } catch (err) {
      // 호출자에게 에러 전달
      throw err;
    }
  };

  // OAuth 로그인: code로 서버에 요청 -> OauthResponse 반환
  const oauthLogin = async (provider: OauthProvider, code: string): Promise<OauthResponse> => {
    try {
      const res = await rawOauthLogin(provider, code);
      setData(res);
      // OAuth 응답에도 토큰이 포함되어 있으므로 저장/상태 갱신
      persistTokensAndSetAuth(res as unknown as { accessToken?: string; refreshToken?: string });
      return res;
    } catch (err) {
      throw err;
    }
  };

  // OAuth 회원가입(연동) -> 서버에서 LoginResponse 반환 (access/refresh 포함)
  const oauthRegister = async (provider: OauthProvider, payload: RegisterRequest): Promise<LoginResponse> => {
    try {
      const res = await rawOauthRegister(provider, payload);
      setData(res);
      persistTokensAndSetAuth(res as unknown as { accessToken?: string; refreshToken?: string });
      return res;
    } catch (err) {
      throw err;
    }
  };

  return (
    <RegistContext.Provider
      value={{
        registerData,
        setRegisterData,
        data: data ?? regData ?? null,
        loading: regLoading || oauthLoading,
        error: regError ?? oauthError ?? null,
        register,
        oauthLogin,
        oauthRegister,
      }}
    >
      {children}
    </RegistContext.Provider>
  );
};

export const useRegist = () => {
  const ctx = useContext(RegistContext);
  if (!ctx) throw new Error("useRegist must be used within a RegistProvider");
  return ctx;
};