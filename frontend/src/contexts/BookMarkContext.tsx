import React, { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { FetchTalesParams } from "../services/myBookMark.service";
import type { UseTalesResult } from "../hooks/useBookMark";
import { useFeed } from "../hooks/useBookMark";

type FeedsContextValue = UseTalesResult & {
  topicFilterOpen: boolean;
  setTopicFilterOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedTopic: number;
  setSelectedTopic: React.Dispatch<React.SetStateAction<number>>;
};

const FeedsContext = createContext<FeedsContextValue | undefined>(undefined);

export const FeedsProvider: React.FC<{
  children: ReactNode;
  initialParams?: Partial<FetchTalesParams>;
}> = ({ children, initialParams }) => {
  const state = useFeed(initialParams);
  const [topicFilterOpen, setTopicFilterOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(0);

  return (
    <FeedsContext.Provider
      value={{
        ...state,
        topicFilterOpen,
        setTopicFilterOpen,
        selectedTopic,
        setSelectedTopic,
      }}
    >
      {children}
    </FeedsContext.Provider>
  );
};

export const useFeedsContext = () => {
  const ctx = useContext(FeedsContext);
  if (!ctx)
    throw new Error("useFeedsContext must be used within FeedsProvider");
  return ctx;
};
