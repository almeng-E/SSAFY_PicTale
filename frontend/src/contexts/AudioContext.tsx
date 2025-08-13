import React, { createContext, useContext, useState, useEffect, ReactNode, useRef } from "react";
import touchSoundSrc from "../assets/sounds/Touch.wav";

interface AudioContextType {
  isBgMusicEnabled: boolean;
  isSoundEffectsEnabled: boolean;
  toggleBgMusic: () => void;
  toggleSoundEffects: () => void;
  setBgMusic: (enabled: boolean) => void;
  setSoundEffects: (enabled: boolean) => void;
  playClickSound: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

interface AudioProviderProps {
  children: ReactNode;
}

const STORAGE_KEY = "app_audio_settings";

export const AudioProvider: React.FC<AudioProviderProps> = ({ children }) => {
  const clickAudioRef = useRef<HTMLAudioElement | null>(null);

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

  const [isSoundEffectsEnabled, setIsSoundEffectsEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const settings = JSON.parse(saved);
        return settings.soundEffects ?? true;
      }
    } catch (error) {
      console.warn("Failed to load audio settings from localStorage:", error);
    }
    return true; // 기본값
  });

  // 클릭 오디오 요소 생성
  useEffect(() => {
    clickAudioRef.current = new Audio(touchSoundSrc);
    clickAudioRef.current.preload = 'auto';
    clickAudioRef.current.volume = 0.5; // 볼륨 조절

    return () => {
      if (clickAudioRef.current) {
        clickAudioRef.current = null;
      }
    };
  }, []);

  // 전역 클릭 이벤트 리스너
  useEffect(() => {
    const handleGlobalClick = () => {
      if (isSoundEffectsEnabled) {
        playClickSound();
      }
    };

    document.addEventListener('click', handleGlobalClick);

    return () => {
      document.removeEventListener('click', handleGlobalClick);
    };
  }, [isSoundEffectsEnabled]);

  // 설정이 변경될 때마다 localStorage에 저장
  useEffect(() => {
    try {
      const settings = { 
        bgMusic: isBgMusicEnabled, 
        soundEffects: isSoundEffectsEnabled 
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (error) {
      console.warn("Failed to save audio settings to localStorage:", error);
    }
  }, [isBgMusicEnabled, isSoundEffectsEnabled]);

  const toggleBgMusic = () => {
    setIsBgMusicEnabled(prev => !prev);
  };

  const toggleSoundEffects = () => {
    setIsSoundEffectsEnabled(prev => !prev);
  };

  const setBgMusic = (enabled: boolean) => {
    setIsBgMusicEnabled(enabled);
  };

  const setSoundEffects = (enabled: boolean) => {
    setIsSoundEffectsEnabled(enabled);
  };

  const playClickSound = () => {
    if (clickAudioRef.current && isSoundEffectsEnabled) {
      try {
        clickAudioRef.current.currentTime = 0; // 처음부터 재생
        clickAudioRef.current.play().catch((error) => {
          console.warn("Failed to play click sound:", error);
        });
      } catch (error) {
        console.warn("Error playing click sound:", error);
      }
    }
  };

  return (
    <AudioContext.Provider value={{ 
      isBgMusicEnabled, 
      isSoundEffectsEnabled, 
      toggleBgMusic, 
      toggleSoundEffects, 
      setBgMusic, 
      setSoundEffects, 
      playClickSound 
    }}>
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