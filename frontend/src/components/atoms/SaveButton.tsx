import React from "react";
import HeaderImageButton from "./HeaderImageButton";
import DownloadIcon from "../../assets/icons/Btn_Download.svg";

interface SaveButtonProps {
  onClick?: () => void;
  size?: number;
}

const SaveButton: React.FC<SaveButtonProps> = ({
  onClick,
  size = 80,
}) => {
  return (
    <HeaderImageButton
      icon={DownloadIcon}
      alt="저장하기"
      onClick={onClick}
      variant="default"
      size={size}
    />
  );
};

export default SaveButton;
