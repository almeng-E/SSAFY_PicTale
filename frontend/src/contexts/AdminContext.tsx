// src/contexts/AdminContext.tsx
import { createContext, useContext, type ReactNode } from "react";
import { useAdmin } from "../hooks/useAdmin";
import type { UseAdminReturn } from "../hooks/useAdmin";

const AdminContext = createContext<UseAdminReturn | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
  const admin = useAdmin({ autoFetch: true });
  return (
    <AdminContext.Provider value={admin}>{children}</AdminContext.Provider>
  );
}

export function useAdminContext(): UseAdminReturn {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdminContext는 AdminProvider 안에서만 사용해야 합니다.");
  }
  return context;
}
