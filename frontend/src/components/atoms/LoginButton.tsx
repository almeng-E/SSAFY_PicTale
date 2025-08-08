// LoginButton.tsx
import React from "react";
import { Link } from "react-router-dom";
import "./LoginButton.css";

interface LoginButtonProps {
  label: string;
  to?: string;
  type?: "submit" | "button";
  buttonType?: "filled" | "outlined";
  className?: string;
  onClick?: () => void;
}

const LoginButton: React.FC<LoginButtonProps> = ({ 
  label, 
  to, 
  type = "button", 
  buttonType = "filled",
  className = "",
  onClick 
}) => {
  // Link로 사용하는 경우
  if (to) {
    return (
      <Link 
        to={to} 
        className={`login-button ${buttonType === "filled" ? "filled" : "outlined"} ${className}`}
      >
        {label}
      </Link>
    );
  }

  // 일반 버튼으로 사용하는 경우
  return (
    <button
      type={type}
      onClick={onClick}
      className={`login-button ${buttonType === "filled" ? "filled" : "outlined"} ${className}`}
    >
      {label}
    </button>
  );
};

export default LoginButton;