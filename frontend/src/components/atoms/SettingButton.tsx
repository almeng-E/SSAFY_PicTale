import React from "react";
import "./SettingButton.css";
import { Link } from "react-router-dom";

interface SettingButtonProps {
  label: string;
  to: string;
  onClick: () => void;
}

const SettingButton: React.FC<SettingButtonProps> = ({
  label,
  to,
  onClick,
}) => {
  return (
    <Link to={to} className="setting-button" onClick={onClick}>
      <span className="setting-button-text">{label}</span>
    </Link>
  );
};

export default SettingButton;
