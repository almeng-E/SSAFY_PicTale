import React, { createContext, useContext,useState } from "react";
import type {ReactNode} from "react";
import type { FetchTalesParams } from "../services/myFeed.service";
import type { UseTalesResult } from "../hooks/useMyFeed";
import {useMyFeed } from "../hooks/useMyFeed";

type MyFeedsContextValue = UseTalesResult & {
  topicFilterOpen: boolean;
  setTopicFilterOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedTopic: number;
  setSelectedTopic: React.Dispatch<React.SetStateAction<number>>;
};


const MyFeedsContext = createContext<MyFeedsContextValue | undefined>(undefined);

export const MyFeedsProvider: React.FC<{ children: ReactNode; initialParams?: Partial<FetchTalesParams> }> = ({
  children,
  initialParams,
}) => {
  const state = useMyFeed(initialParams);
  const [topicFilterOpen, setTopicFilterOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(0);
  return <MyFeedsContext.Provider value={{
        ...state,
        topicFilterOpen,
        setTopicFilterOpen,
        selectedTopic,
        setSelectedTopic,
      }}
    >
      {children}</MyFeedsContext.Provider>;
};

export const useMyFeedsContext = () => {
  const ctx = useContext(MyFeedsContext);
  if (!ctx) throw new Error("useMyFeedsContext must be used within MyFeedsProvider");
  return ctx;
};