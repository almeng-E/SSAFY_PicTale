import React from "react";
import DrawSelectLayout from "../../components/layouts/DrawSelectLayout.tsx";
import CategoryCard from "../../components/atoms/CategoryCard.tsx";
import "./DrawSelectPage.css";

const DrawSelectPage: React.FC = () => {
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

  // 카테고리 클릭 핸들러 (추가 로직이 필요한 경우)
  const handleCategoryClick = (categoryId: string, path: string) => {
    console.log(`${categoryId} 카테고리 클릭됨 ${path} 이동경로`);
    // 추가 분석이나 로깅 로직
  };

  return (
    <DrawSelectLayout pageTitle="그리고 싶은 단어 주제를 골라주세요">
      <div className="draw-select-container">
        <h1 className="draw-select-title">그림 선택 페이지</h1>
        <p className="draw-select-description">
          여기에서 그릴 주제를 선택합니다.
        </p>

        {/* 카테고리 카드 그리드 */}
        <div className="category-grid">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              id={category.id}
              label={category.label}
              backgroundColor={category.backgroundColor}
              linkTo={category.path}
              onClick={() => handleCategoryClick(category.id, category.path)}
              size="medium"
              variant="default"
              placeholder="🖼️"
            />
          ))}
        </div>
      </div>
    </DrawSelectLayout>
  );
};

export default DrawSelectPage;
