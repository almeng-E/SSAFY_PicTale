import { createContext, useContext, useMemo, useState, useCallback } from "react";
import type { PropsWithChildren } from "react";

type LoadingCtx = {
  active: number;
  show: () => void;
  hide: () => void;
};

const Ctx = createContext<LoadingCtx | null>(null);

export function LoadingProvider({ children }: PropsWithChildren) {
  const [active, setActive] = useState(0);
  const show = useCallback(() => setActive(n => n + 1), []);
  const hide = useCallback(() => setActive(n => Math.max(0, n - 1)), []);
  const value = useMemo(() => ({ active, show, hide }), [active, show, hide]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLoading() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLoading must be used within LoadingProvider");
  return ctx;
}
