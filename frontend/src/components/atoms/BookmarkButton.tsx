import React from "react";
import HeaderImageButton from "./HeaderImageButton";
import BookmarkIcon from "../../assets/icons/Btn_Bookmark.svg";
import UnbookmarkIcon from "../../assets/icons/Btn_Unbookmark.svg";

interface BookmarkButtonProps {
  isBookmarked?: boolean;
  onClick?: () => void;
  size?: number;
}

const BookmarkButton: React.FC<BookmarkButtonProps> = ({
  isBookmarked = false,
  onClick,
  size = 80,
}) => {
  return (
    <HeaderImageButton
      icon={isBookmarked ? UnbookmarkIcon : BookmarkIcon}
      alt={isBookmarked ? "책갈피 해제" : "책갈피 추가"}
      onClick={onClick}
      variant="default"
      size={size}
    />
  );
};

export default BookmarkButton;
