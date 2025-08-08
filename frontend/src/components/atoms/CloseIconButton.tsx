import React from "react";
import "./CloseIconButton.css";

interface Props {
  onClick?: () => void;
  size?: "large" | "small";
}

const CloseIconButton: React.FC<Props> = ({ onClick, size = "large" }) => (
  <button
    className={`close-icon-button ${size}`}
    onClick={onClick}
    aria-label="닫기"
    type="button"
  >
    ×
  </button>
);

export default CloseIconButton;
