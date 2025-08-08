import React from 'react';
import './SettingButton.css';
import { Link } from 'react-router-dom';

interface SettingButtonProps {
  label: string;
  to: string;
}

const SettingButton: React.FC<SettingButtonProps> = ({ label, to }) => {
  return (
    <Link to={to} className="setting-button">
      <span className="setting-button-text">{label}</span>
    </Link>
  );
};

export default SettingButton;
