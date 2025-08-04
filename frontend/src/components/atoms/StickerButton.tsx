import React from "react";
import "./StickerButton.css";

interface StickerButtonProps {
  label: string;
  onClick?: () => void;
  fontSize?: number; // px 단위 (기본값: 32)
}

const StickerButton: React.FC<StickerButtonProps> = ({ label, onClick, fontSize = 32 }) => {
  return (
    <button className="sticker-button" style={{ fontSize: `${fontSize}px` }} onClick={onClick}>
      {label}
    </button>
  );
};

export default StickerButton;
