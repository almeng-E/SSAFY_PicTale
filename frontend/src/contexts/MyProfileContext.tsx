import { createContext, useContext } from "react";
import type { MyProfileDTO } from "../services/user.service";

export interface MyProfileContextType {
  profile: MyProfileDTO | null;
  loading: boolean;
  error: string | null;
  updateProfileImage: (file: File) => Promise<void>;
}

export const MyProfileContext = createContext<MyProfileContextType | undefined>(
  undefined
);

export const useMyProfileContext = () => {
  const ctx = useContext(MyProfileContext);
  if (!ctx)
    throw new Error("MyProfileContext must be used within MyProfileProvider");
  return ctx;
};
