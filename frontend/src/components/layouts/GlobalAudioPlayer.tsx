import React, { useEffect, useRef } from "react";
import bgmSrc from "../../assets/sounds/bgm.mp3";

const GlobalAudioPlayer: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const handleUserGesture = () => {
      audioRef.current?.play().catch(() => {});
      document.removeEventListener("click", handleUserGesture);
    };

    document.addEventListener("click", handleUserGesture);

    return () => {
      audioRef.current?.pause();
    };
  }, []);

  return (
    <audio ref={audioRef} loop>
      <source src={bgmSrc} type="audio/mp3" />
    </audio>
  );
};

export default GlobalAudioPlayer;
