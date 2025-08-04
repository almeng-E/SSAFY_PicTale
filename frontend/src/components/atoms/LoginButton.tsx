// LoginButton.tsx
import React from "react";
import { Link } from "react-router-dom";
import "./LoginButton.css";

interface LoginButtonProps {
  label: string;
  to: string;
  type?: "filled" | "outlined";
}

const LoginButton: React.FC<LoginButtonProps> = ({ label, to, type = "filled" }) => {
  return (
    <Link to={to} className={`login-button ${type === "filled" ? "filled" : "outlined"}`}>
      {label}
    </Link>
  );
};

export default LoginButton;
