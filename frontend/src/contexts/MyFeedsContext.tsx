import React, { createContext, useContext } from "react";
import type {ReactNode} from "react";
import type { FetchTalesParams } from "../services/myFeed.service";
import type { UseTalesResult } from "../hooks/useMyFeed";
import {useMyFeed } from "../hooks/useMyFeed";

type MyFeedsContextValue = UseTalesResult;

const MyFeedsContext = createContext<MyFeedsContextValue | undefined>(undefined);

export const MyFeedsProvider: React.FC<{ children: ReactNode; initialParams?: Partial<FetchTalesParams> }> = ({
  children,
  initialParams,
}) => {
  const state = useMyFeed(initialParams);
  return <MyFeedsContext.Provider value={state}>{children}</MyFeedsContext.Provider>;
};

export const useMyFeedsContext = () => {
  const ctx = useContext(MyFeedsContext);
  if (!ctx) throw new Error("useMyFeedsContext must be used within MyFeedsProvider");
  return ctx;
};