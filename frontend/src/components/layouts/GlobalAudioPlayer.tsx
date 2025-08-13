import React, { useEffect, useRef } from "react";
import bgmSrc from "../../assets/sounds/bgm.mp3";
import { useAudio } from "../../contexts/AudioContext";

const GlobalAudioPlayer: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const { isBgMusicEnabled } = useAudio();
  const hasUserInteracted = useRef<boolean>(false);

  useEffect(() => {
    const handleUserGesture = () => {
      hasUserInteracted.current = true;
      if (isBgMusicEnabled && audioRef.current) {
        audioRef.current.volume = 1; // 터치음 볼륨 설정
        audioRef.current.play().catch(() => {});
      }
      document.removeEventListener("click", handleUserGesture);
    };

    document.addEventListener("click", handleUserGesture);

    return () => {
      document.removeEventListener("click", handleUserGesture);
      audioRef.current?.pause();
    };
  }, []);

  useEffect(() => {
    // 사용자가 이미 상호작용했을 때만 음악 제어
    if (hasUserInteracted.current && audioRef.current) {
      if (isBgMusicEnabled) {
        audioRef.current.volume = 0.1; // 배경음악 볼륨을 30%로 설정
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
    }
  }, [isBgMusicEnabled]);

  return (
    <audio ref={audioRef} loop volume={0.3}>
      <source src={bgmSrc} type="audio/mp3" />
    </audio>
  );
};

export default GlobalAudioPlayer;