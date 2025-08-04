import React from "react";
import { Link, useNavigate } from "react-router-dom";

// 뒤로가기 버튼 컴포넌트
export const BackButton: React.FC = () => {
  const navigate = useNavigate();

  return (
    <button
      style={{
        background: "none",
        border: "none",
        color: "white",
        cursor: "pointer",
        fontSize: "1rem",
        padding: "0.5rem",
        borderRadius: "4px",
        transition: "background-color 0.2s",
      }}
      onClick={() => navigate(-1)}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "transparent";
      }}
    >
      ← 뒤로
    </button>
  );
};

// 마이룸/마이홈 버튼 컴포넌트
interface HomeButtonProps {
  label?: "마이룸" | "마이홈";
}

export const HomeButton: React.FC<HomeButtonProps> = ({ label = "마이룸" }) => {
  return (
    <Link
      to="/my/room"
      style={{
        color: "white",
        padding: "0.5rem 1rem",
        borderRadius: "4px",
        background: "rgba(255,255,255,0.1)",
        textDecoration: "none",
        transition: "background-color 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)";
      }}
    >
      🏠 {label}
    </Link>
  );
};

// 친구추가 버튼 컴포넌트
interface AddFriendButtonProps {
  onClick?: () => void;
}

export const AddFriendButton: React.FC<AddFriendButtonProps> = ({
  onClick = () => console.log("친구추가 버튼 클릭"),
}) => {
  return (
    <button
      style={{
        color: "white",
        padding: "0.5rem 1rem",
        borderRadius: "4px",
        background: "rgba(40, 167, 69, 0.8)",
        border: "none",
        cursor: "pointer",
        textDecoration: "none",
        transition: "background-color 0.2s",
      }}
      onClick={onClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(40, 167, 69, 1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(40, 167, 69, 0.8)";
      }}
    >
      👥 친구추가
    </button>
  );
};

// 삭제하기 버튼 컴포넌트
interface DeleteButtonProps {
  onDelete?: () => void;
  label?: string;
}

export const DeleteButton: React.FC<DeleteButtonProps> = ({
  onDelete,
  label = "삭제하기",
}) => {
  return (
    <button
      style={{
        color: "white",
        padding: "0.5rem 1rem",
        borderRadius: "4px",
        background: "rgba(220, 53, 69, 0.8)",
        border: "none",
        cursor: "pointer",
        textDecoration: "none",
        transition: "background-color 0.2s",
      }}
      onClick={onDelete}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(220, 53, 69, 1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(220, 53, 69, 0.8)";
      }}
    >
      🗑️ {label}
    </button>
  );
};

// 버튼 그룹 컴포넌트 (여러 버튼을 묶어서 사용)
interface ButtonGroupProps {
  children: React.ReactNode;
  gap?: string;
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({
  children,
  gap = "0.5rem",
}) => {
  return <div style={{ display: "flex", gap }}>{children}</div>;
};
