import React from 'react';
import './FriendChoiceButton.css';

interface FriendChoiceButtonProps {
  label: string;
  onClick?: () => void;
}

const FriendChoiceButton: React.FC<FriendChoiceButtonProps> = ({ label, onClick }) => {
  return (
    <button className="friend-choice-button" onClick={onClick}>
      {label}
    </button>
  );
};

export default FriendChoiceButton;
