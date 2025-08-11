import React from "react";
import "./CategoryButton.css";

interface CategoryButtonProps {
  label: string;
  onClick?: () => void;
}

const CategoryButton: React.FC<CategoryButtonProps> = ({ label, onClick }) => {
  return (
    <button className="category-button" onClick={onClick}>
      {label}
    </button>
  );
};

export default CategoryButton;
