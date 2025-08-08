import React from 'react';
import './OnOffButton.css';

interface OnOffButtonProps {
  label: 'ON' | 'OFF';
  onClick?: () => void;
}

const OnOffButton: React.FC<OnOffButtonProps> = ({ label, onClick }) => {
  return (
    <button className="onoff-button" onClick={onClick}>
      {label}
    </button>
  );
};

export default OnOffButton;
