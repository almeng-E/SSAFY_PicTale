// RegistContext.tsx
import React, { createContext, useContext, useState, ReactNode } from "react";
import { useRegister } from "../hooks/useLogin";
import { useOAuthLoginRegister} from "../hooks/useOAuth";
import type { RegisterRequest, RegisterResponse, LoginResponse, OauthResponse,OauthProvider } from "../services/login.service";

interface RegistContextType {
  registerData: RegisterRequest;
  setRegisterData: React.Dispatch<React.SetStateAction<RegisterRequest>>;
  data: RegisterResponse | LoginResponse | null;
  loading: boolean;
  error: string | null;

  register: (data?: RegisterRequest) => Promise<RegisterResponse>;
  oauthLogin: (provider: OauthProvider, code: string) => Promise<OauthResponse>;
  oauthRegister: (provider: OauthProvider, data: RegisterRequest) => Promise<LoginResponse>;
}

const RegistContext = createContext<RegistContextType | undefined>(undefined);

export const RegistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { execute: executeRegister, data: regData, loading: regLoading, error: regError } = useRegister();
  const { oauthLogin, oauthRegister, loading: oauthLoading, error: oauthError } = useOAuthLoginRegister();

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
  const [data, setData] = useState<RegisterResponse | LoginResponse | null>(null);

  const register = async (payload?: RegisterRequest) => {
    const res = await executeRegister(payload ?? registerData);
    setData(res);
    return res;
  };

  const handleOAuthRegister = async (provider: OauthProvider, payload: RegisterRequest) => {
    const res = await oauthRegister(provider, payload);
    setData(res);
    return res;
  };

  return (
    <RegistContext.Provider
      value={{
        registerData,
        setRegisterData,
        data: data ?? regData,
        loading: regLoading || oauthLoading,
        error: regError ?? oauthError,
        register,
        oauthLogin,
        oauthRegister: handleOAuthRegister,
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
