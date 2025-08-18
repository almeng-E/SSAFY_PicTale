import React from "react";
import { Link } from "react-router-dom";
import "./ActionButton.css";

interface ActionButtonProps {
  label: string;
  to?: string; // 있으면 링크로
  onClick?: () => void; // 없으면 링크, 있으면 버튼
  fontSize?: number;
  loading?: boolean;
  disabled?: boolean;
}

const ActionButton: React.FC<ActionButtonProps> = ({
  label,
  to,
  onClick,
  fontSize = 24,
  loading = false,
  disabled = false,
}) => {
  const style = { fontSize: `${fontSize}px` };

  if (to) {
    // SPA 내 라우팅용 (react-router-dom)
    return (
      <Link to={to} className="action-button" style={style}>
        {label}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      className="action-button"
      style={style}
      disabled={disabled || loading}
    >
      {loading ? (
        <span>
          <span className="action-button-spinner" style={{ marginRight: 8 }} />
          업로드 중...
        </span>
      ) : (
        label
      )}
    </button>
  );
};

export default ActionButton;
