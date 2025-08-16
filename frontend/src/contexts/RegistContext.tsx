import React, { createContext, useContext, useState, ReactNode } from "react";
import { useRegister } from "../hooks/useLogin"; 
import type { RegisterRequest, RegisterResponse } from "../services/login.service";


interface RegistContextType {
  data: RegisterResponse | null;
  loading: boolean;
  error: string | null;
  register: (registerData: RegisterRequest) => Promise<RegisterResponse>;
}

const RegistContext = createContext<RegistContextType | undefined>(undefined);

export const RegistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { execute: register, data, loading, error } = useRegister();

  return (
    <RegistContext.Provider value={{ data, loading, error, register }}>
      {children}
    </RegistContext.Provider>
  );
};

export const useRegist = () => {
  const context = useContext(RegistContext);
  if (!context) throw new Error("useRegist must be used within a RegistProvider");
  return context;
};