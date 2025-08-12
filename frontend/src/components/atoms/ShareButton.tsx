import React from "react";
import HeaderImageButton from "./HeaderImageButton";
import ShareIcon from "../../assets/icons/Btn_Share.svg";

interface ShareButtonProps {
  onClick?: () => void;
  size?: number;
}

const ShareButton: React.FC<ShareButtonProps> = ({ onClick, size = 80 }) => {
  return (
    <HeaderImageButton
      icon={ShareIcon}
      alt="공유하기"
      onClick={onClick}
      variant="default"
      size={size}
    />
  );
};

export default ShareButton;
