import { useState } from "react";
import { login,registerUser } from "../services/login.service";
import type { LoginRequest, RegisterRequest,RegisterResponse} from "../services/login.service";
import { useAuth } from "../contexts/AuthContext";

export const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { login: setAuthUser } = useAuth(); // AuthContext의 login 함수 사용

  const mutate = async (params: LoginRequest) => {
    setLoading(true);
    setError(null);
    try {
      const response = await login(params);
    //   setAuthUser(response.data); // Context에 로그인 정보 저장 + 토큰 localStorage 저장
      return response;
    } catch (err: any) {
      setError(err.response?.data?.message || "로그인 실패");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { mutate, loading, error };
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

  return { execute, data, loading, error,setError };
};