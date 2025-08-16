import React, { createContext, useContext, useState, ReactNode } from "react";
import { useRegister } from "../hooks/useLogin";
import type { RegisterRequest, RegisterResponse } from "../services/login.service";

interface RegistContextType {
  registerData: RegisterRequest;
  setRegisterData: React.Dispatch<React.SetStateAction<RegisterRequest>>;
  data: RegisterResponse | null;
  loading: boolean;
  error: string | null;
  register: () => Promise<RegisterResponse>;
}

const RegistContext = createContext<RegistContextType | undefined>(undefined);

export const RegistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { execute: executeRegister, data, loading, error } = useRegister();

  const [registerData, setRegisterData] = useState<RegisterRequest>({
    email: "",
    password: "",
    userName: "",
    nickname: "",
    birthday: "",
  });

  const register = async () => {
    return await executeRegister(registerData);
  };

  return (
    <RegistContext.Provider
      value={{ registerData, setRegisterData, data, loading, error, register }}
    >
      {children}
    </RegistContext.Provider>
  );
};

export const useRegist = () => {
  const context = useContext(RegistContext);
  if (!context) throw new Error("useRegist must be used within a RegistProvider");
  return context;
};
