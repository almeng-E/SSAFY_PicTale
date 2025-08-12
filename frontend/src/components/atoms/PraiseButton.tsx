import React from "react";
import HeaderImageButton from "./HeaderImageButton";
import CommentsIcon from "../../assets/icons/Btn_Comments.svg";

interface PraiseButtonProps {
  onClick?: () => void;
  size?: number;
}

const PraiseButton: React.FC<PraiseButtonProps> = ({ onClick, size = 80 }) => {
  return (
    <HeaderImageButton
      icon={CommentsIcon}
      alt="칭찬하기"
      onClick={onClick}
      variant="default"
      size={size}
    />
  );
};

export default PraiseButton;
