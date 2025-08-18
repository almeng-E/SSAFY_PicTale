import React from "react";
import DrawSelectLayout from "../../components/layouts/DrawSelectLayout.tsx";
import CategoryCard from "../../components/atoms/CategoryCard.tsx";

import "./DrawSelectPage.css";
import CategoryCharacterImage from "../../assets/categoryCardImages/CategoryCharacterImage.png";
import CategoryEmotionImage from "../../assets/categoryCardImages/CategoryEmotionImage.png";
import CategoryObjectImage from "../../assets/categoryCardImages/CategoryObjectImage.png";
import CategoryActionImage from "../../assets/categoryCardImages/CategoryActionImage.png";
import { H4Black } from "../../components/atoms/Typography.tsx";

const DrawSelectPage: React.FC = () => {
  // 카테고리 데이터
  const categories = [
    {
      id: "character",
      label: "등장인물",
      path: "/draw/character",
      backgroundColor: "#E8D5FF", // 연보라
      image: CategoryCharacterImage,
    },
    {
      id: "emotion",
      label: "감정",
      path: "/draw/emotion",
      backgroundColor: "#FFE8E8", // 연분홍
      image: CategoryEmotionImage,
    },
    {
      id: "object",
      label: "사물",
      path: "/draw/object",
      backgroundColor: "#E8F5FF", // 연파랑
      image: CategoryObjectImage,
    },
    {
      id: "action",
      label: "행동",
      path: "/draw/action",
      backgroundColor: "#FFF5E8", // 연주황
      image: CategoryActionImage,
    },
  ];

  // 카테고리 클릭 핸들러 (추가 로직이 필요한 경우)
  // const handleCategoryClick = (categoryId: string, path: string) => {
  //   // ...existing code...
  //   // 추가 분석이나 로깅 로직
  // };

  return (
    <DrawSelectLayout pageTitle="주제 선택">
      <div className="draw-select-container">
        <H4Black className="draw-select-title">우리 어떤 주제를 그려볼까요?</H4Black>

        {/* 카테고리 카드 그리드 */}
        <div className="category-grid">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              id={category.id}
              label={category.label}
              // backgroundColor={category.backgroundColor}
              linkTo={category.path}
              image={category.image}
              // onClick={() => handleCategoryClick(category.id, category.path)}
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
