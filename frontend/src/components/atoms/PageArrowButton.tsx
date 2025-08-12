import React from "react";
import "./PageArrowButton.css";

interface PageArrowButtonProps {
  direction: "left" | "right";
  onClick?: () => void;
}

const PageArrowButton: React.FC<PageArrowButtonProps> = ({ direction, onClick }) => {
  return (
    <button
      className={`page-arrow-button ${direction === "left" ? "left" : "right"}`}
      onClick={onClick}
    >
      <div className="arrow-body" />
    </button>
  );
};

export default PageArrowButton;
