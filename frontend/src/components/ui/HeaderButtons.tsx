import React, { useState } from "react";

import { useNavigate } from "react-router-dom";
import HeaderImageButton from "../atoms/HeaderImageButton";
import ReportModal from "../modals/ReportModal";

// 아이콘 import (기존 경로 참조)
import BackIcon from "../../assets/icons/Btn_Back.svg";
import MyRoomIcon from "../../assets/icons/Btn_MyRoom.svg";
import DeleteIcon from "../../assets/icons/Btn_Delete.svg";
import EditIcon from "../../assets/icons/Btn_Edit.svg";
import SaveIcon from "../../assets/icons/Btn_Save.svg";
import LogoutIcon from "../../assets/icons/Btn_Logout.svg";

import ReportIcon from "../../assets/icons/Btn_Report.svg";
import NotificationIcon from "../../assets/icons/Btn_Notifications.svg";
import ParentModeIcon from "../../assets/icons/Btn_ParentMode.svg";
import FollowIcon from "../../assets/icons/Btn_Follow.svg";
import UnfollowIcon from "../../assets/icons/Btn_Unfollow.svg";

// modal
import NewsModal from "../../components/modals/NewsModal"; // 새로 추가
import ParentVerificationModal from "../modals/ParentVerificationModal";

// 뒤로가기 버튼 컴포넌트
export const BackButton: React.FC = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1); // 이전 페이지로
  };

  return (
    <HeaderImageButton
      icon={BackIcon}
      alt="뒤로가기"
      onClick={handleBack}
      variant="back"
      size={100}
    />
  );
};

// 로그아웃 버튼 컴포넌트
interface LogoutButtonProps {
  onClick?: () => void;
}

export const LogoutButton: React.FC<LogoutButtonProps> = ({
  onClick = () => console.log("로그아웃 버튼 클릭"),
}) => {
  return (
    <HeaderImageButton
      icon={LogoutIcon}
      alt="로그아웃"
      onClick={onClick}
      variant="default"
      size={100}
    />
  );
};

// 마이룸/마이홈 버튼 컴포넌트
interface HomeButtonProps {
  label?: "마이룸" | "마이홈";
  path?: string; // 커스텀 경로
}

export const HomeButton: React.FC<HomeButtonProps> = ({
  label = "마이룸",
  path = "/my/room",
}) => {
  const navigate = useNavigate();

  const handleHome = () => {
    navigate(path);
  };

  return (
    <HeaderImageButton
      icon={MyRoomIcon}
      alt={label}
      onClick={handleHome}
      variant="home"
      size={100}
    />
  );
};

interface NotificationProps {
  label?: string;
}

export const NotificationsButton: React.FC<NotificationProps> = ({
  label = "소식함",
}) => {
  const [newsModalOpen, setNewsModalOpen] = useState(false);

  const handleNotification = () => {
    setNewsModalOpen(true);
  };

  return (
    <>
      <HeaderImageButton
        icon={NotificationIcon}
        alt={label}
        onClick={handleNotification}
        variant="home"
        size={100}
      />
      {newsModalOpen && (
        <NewsModal
          isOpen={newsModalOpen}
          onClose={() => setNewsModalOpen(false)}
        />
      )}
    </>
  );
};

// 보호자 모드 버튼 컴포넌트
export const ParentModeButton: React.FC = () => {
  const [isParentModalOpen, setIsParentModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleParentModeClick = () => {
    setIsParentModalOpen(true);
  };

  const handleModalClose = () => {
    setIsParentModalOpen(false);
  };

  const handleParentVerificationSuccess = () => {
    setIsParentModalOpen(false);
    navigate("/parent-mode");
  };

  return (
    <>
      <HeaderImageButton
        icon={ParentModeIcon}
        alt="보호자 모드"
        onClick={handleParentModeClick}
        variant="default"
        size={100}
      />
      <ParentVerificationModal
        isOpen={isParentModalOpen}
        onClose={handleModalClose}
        onSuccess={handleParentVerificationSuccess}
      />
    </>
  );
};

interface EditButtonProps {
  isEditing: boolean;
  onToggle: () => void;
}

export const EditButton: React.FC<EditButtonProps> = ({
  isEditing,
  onToggle,
}) => {
  return (
    <HeaderImageButton
      icon={isEditing ? SaveIcon : EditIcon}
      alt={isEditing ? "저장하기" : "수정하기"}
      onClick={onToggle}
      variant="home"
      size={100}
    />
  );
};

interface SaveButtonProps {
  onSave?: () => void;
  size?: number;
}

export const SaveButton: React.FC<SaveButtonProps> = ({
  onSave,
  size = 100,
}) => {
  return (
    <HeaderImageButton
      icon={SaveIcon}
      alt="저장하기"
      onClick={onSave}
      variant="home"
      size={size}
    />
  );
};

// 신고하기 버튼 컴포넌트
interface ReportButtonProps {
  taleId: string; // 신고할 동화의 ID
}

export const ReportButton: React.FC<ReportButtonProps> = ({ taleId }) => {
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const handleReportClick = () => {
    setIsReportModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsReportModalOpen(false);
  };

  return (
    <>
      <HeaderImageButton
        icon={ReportIcon}
        alt="신고하기"
        onClick={handleReportClick}
        variant="default"
        size={100}
      />
      <ReportModal
        isOpen={isReportModalOpen}
        onClose={handleCloseModal}
        taleId={taleId}
      />
    </>
  );
};

// 친구하기 토글 버튼 컴포넌트
interface FriendButtonProps {
  isFollowing?: boolean;
  onClick?: (newFollowState: boolean) => void;
  size?: number;
}

export const FriendButton: React.FC<FriendButtonProps> = ({
  isFollowing = false,
  onClick,
  size = 100,
}) => {
  const handleToggle = () => {
    const newState = !isFollowing;
    onClick?.(newState);
  };

  return (
    <HeaderImageButton
      icon={isFollowing ? UnfollowIcon : FollowIcon}
      alt={isFollowing ? "친구 해제" : "친구 추가"}
      onClick={handleToggle}
      variant="default"
      size={size}
    />
  );
};

// 삭제하기 버튼 컴포넌트 (이미지 버전)
interface DeleteImageButtonProps {
  onDelete?: () => void;
  label?: string;
}

export const DeleteImageButton: React.FC<DeleteImageButtonProps> = ({
  onDelete,
  label = "삭제하기",
}) => {
  const handleDelete = () => {
    if (onDelete) {
      onDelete();
    } else {
      // 기본 삭제 로직
      if (window.confirm("정말 삭제하시겠습니까?")) {
        console.log("삭제 실행");
      }
    }
  };

  return (
    <HeaderImageButton
      icon={DeleteIcon}
      alt={label}
      onClick={handleDelete}
      variant="delete"
      size={100}
    />
  );
};

// 기존 텍스트 기반 버튼들 (호환성 유지)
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
        padding: "1rem 1rem 0.5rem 1rem", // paddingTop 추가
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

// 텍스트 기반 삭제 버튼 (기존 호환성 유지)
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
        padding: "1rem 1rem 0.5rem 1rem", // paddingTop 추가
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

// 버튼 그룹 컴포넌트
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
