import React from "react";
import { useNavigate } from "react-router-dom";
import DrawSelectLayout from "../../components/layouts/DrawSelectLayout";
import "./DrawSelectPage.css";

const DrawSelectPage: React.FC = () => {
  const navigate = useNavigate();

  // 카테고리 데이터
  const categories = [
    {
      id: "character",
      label: "등장인물",
      path: "/draw/character",
      backgroundColor: "#E8D5FF", // 연보라
    },
    {
      id: "emotion",
      label: "감정",
      path: "/draw/emotion",
      backgroundColor: "#FFE8E8", // 연분홍
    },
    {
      id: "object",
      label: "사물",
      path: "/draw/object",
      backgroundColor: "#E8F5FF", // 연파랑
    },
    {
      id: "action",
      label: "행동",
      path: "/draw/action",
      backgroundColor: "#FFF5E8", // 연주황
    },
  ];

  // 카테고리 클릭 핸들러
  const handleCategoryClick = (path: string) => {
    navigate(path);
  };

  return (
    <DrawSelectLayout pageTitle="그리고 싶은 단어 주제를 골라주세요">
      <div className="category-grid">
        {categories.map((category) => (
          <div
            key={category.id}
            className="category-card"
            onClick={() => handleCategoryClick(category.path)}
          >
            {/* 이미지 영역 (나중에 이미지 추가될 곳) */}
            <div
              className="category-image"
              style={{ backgroundColor: category.backgroundColor }}
            >
              {/* 임시 플레이스홀더 */}
              <span className="image-placeholder">🖼️</span>
            </div>

            {/* 라벨 버튼 */}
            <div className="category-button">
              <span className="category-label">{category.label}</span>
            </div>
          </div>
        ))}
      </div>
    </DrawSelectLayout>
  );
};

export default DrawSelectPage;
