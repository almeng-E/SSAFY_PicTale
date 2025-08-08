import React from 'react';
import './CloseIconButton.css';

interface CloseIconButtonProps {
  size?: 'large' | 'small';
  onClick?: () => void;
}

const CloseIconButton: React.FC<CloseIconButtonProps> = ({ size = 'large', onClick }) => {
  return (
    <button
      className={`close-icon-button ${size}`}
      onClick={onClick}
    >
      ×
    </button>
  );
};

export default CloseIconButton;
