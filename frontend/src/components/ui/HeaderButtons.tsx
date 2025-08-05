import React from "react";
import { Link, useNavigate } from "react-router-dom";
import BackIcon from "../../assets/icons/Btn_Back.svg";
import MyRoomIcon from "../../assets/icons/Btn_MyRoom.svg";

// 뒤로가기 버튼 컴포넌트 - SVG 이미지 사용
export const BackButton: React.FC = () => {
  const navigate = useNavigate();

  return (
    <button
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: "0.5rem",
        borderRadius: "4px",
        transition: "all 0.2s ease",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      onClick={() => navigate(-1)}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)";
        e.currentTarget.style.transform = "scale(1.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "transparent";
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      <img
        src={BackIcon}
        alt="뒤로가기"
        style={{
          width: "80px",
          height: "80px",
          display: "block",
        }}
      />
    </button>
  );
};

// 마이룸/마이홈 버튼 컴포넌트 - SVG 이미지 사용
interface HomeButtonProps {
  label?: "마이룸" | "마이홈";
}

export const HomeButton: React.FC<HomeButtonProps> = ({ label = "마이룸" }) => {
  return (
    <Link
      to="/my/room"
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: "0.5rem",
        borderRadius: "4px",
        transition: "all 0.2s ease",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textDecoration: "none",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)";
        e.currentTarget.style.transform = "scale(1.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "transparent";
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      <img
        src={MyRoomIcon}
        alt={label}
        style={{
          width: "80px",
          height: "80px",
          display: "block",
        }}
      />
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
        display: "flex",
        alignItems: "center",
        gap: "0.25rem",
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
        display: "flex",
        alignItems: "center",
        gap: "0.25rem",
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
