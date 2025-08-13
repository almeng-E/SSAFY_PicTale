import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface AudioContextType {
  isBgMusicEnabled: boolean;
  toggleBgMusic: () => void;
  setBgMusic: (enabled: boolean) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

interface AudioProviderProps {
  children: ReactNode;
}

const STORAGE_KEY = "app_audio_settings";

export const AudioProvider: React.FC<AudioProviderProps> = ({ children }) => {
  // localStorage에서 초기값 읽기
  const [isBgMusicEnabled, setIsBgMusicEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const settings = JSON.parse(saved);
        return settings.bgMusic ?? true;
      }
    } catch (error) {
      console.warn("Failed to load audio settings from localStorage:", error);
    }
    return true; // 기본값
  });

  // 설정이 변경될 때마다 localStorage에 저장
  useEffect(() => {
    try {
      const settings = { bgMusic: isBgMusicEnabled };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (error) {
      console.warn("Failed to save audio settings to localStorage:", error);
    }
  }, [isBgMusicEnabled]);

  const toggleBgMusic = () => {
    setIsBgMusicEnabled(prev => !prev);
  };

  const setBgMusic = (enabled: boolean) => {
    setIsBgMusicEnabled(enabled);
  };

  return (
    <AudioContext.Provider value={{ isBgMusicEnabled, toggleBgMusic, setBgMusic }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = (): AudioContextType => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
};