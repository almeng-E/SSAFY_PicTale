import React from "react";
import "./RoundedPurpleButton.css";

interface RoundedPurpleButtonProps {
  label: string;
  onClick?: () => void;
  style?: React.CSSProperties; // 개별 위치 지정용
}

const RoundedPurpleButton: React.FC<RoundedPurpleButtonProps> = ({ label, onClick, style }) => {
  return (
    <button className="rounded-purple-button" style={style} onClick={onClick}>
      {label}
    </button>
  );
};

export default RoundedPurpleButton;
