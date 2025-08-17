import React, { createContext, useContext } from "react";

type EditContextType = {
  isEditing: boolean;
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
  toggleEdit: () => void;
  saveHandler?: () => Promise<boolean> | boolean;
  setSaveHandler: React.Dispatch<
    React.SetStateAction<(() => Promise<boolean> | boolean) | undefined>
  >;
};

const EditContext = createContext<EditContextType | undefined>(undefined);

export const EditProvider = EditContext.Provider;

export const useEdit = () => {
  const ctx = useContext(EditContext);
  if (!ctx) throw new Error("useEdit must be used within EditProvider");
  return ctx;
};
