import React from "react";
import { useMyProfile } from "../hooks/useMyProfile";
import { MyProfileContext } from "./MyProfileContext";

export const MyProfileProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useMyProfile();
  return (
    <MyProfileContext.Provider value={value}>
      {children}
    </MyProfileContext.Provider>
  );
};
