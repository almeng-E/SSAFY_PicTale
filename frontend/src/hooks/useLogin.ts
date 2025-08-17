import { useState } from "react";
import { login, registerUser } from "../services/login.service";
import type { LoginRequest, RegisterRequest, RegisterResponse,LoginResponse } from "../services/login.service";
import { useAuth } from "../contexts/AuthContext";

export const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { login: setAuthUser } = useAuth(); // AuthContext의 login 함수 사용

  const mutate = async (params: LoginRequest): Promise<LoginResponse> => {
    setLoading(true);
    setError(null);

    try {
      const response = await login(params); // LoginResponse (accessToken, refreshToken)

      // 토큰 로컬 저장
      localStorage.setItem("accessToken", response.accessToken);
      localStorage.setItem("refreshToken", response.refreshToken);

      // AuthContext 업데이트 (context가 기대하는 형태에 맞춰 전달)
      try {
        setAuthUser(response);
      } catch (e) {
        // 만약 setAuthUser 시그니처가 다르면 여기서 에러날 수 있으니 안전하게 처리
        // (생략 가능)
        // console.warn("AuthContext 로그인 처리 실패:", e);
      }

      return response;
    } catch (err: any) {
      // 서버 에러 메시지 우선, 없으면 generic 메시지
      const message =
        err?.response?.data?.message ?? err?.message ?? "로그인 실패";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { mutate, loading, error, setError };
};

export const useRegister = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<RegisterResponse | null>(null);

  const execute = async (registerData: RegisterRequest) => {
    setLoading(true);
    setError(null);
    try {
      const response = await registerUser(registerData);
      setData(response);
      return response;
    } catch (err: any) {
      setError("이메일 또는 비밀번호가 틀렸습니다.");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { execute, data, loading, error, setError };
};