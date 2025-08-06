import React from "react";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";
import CategoryCard from "../../../components/atoms/CategoryCard";

const SelectSubjectPage: React.FC = () => {
  // 주제 데이터 배열
  const subjects = [
    {
      id: "daily",
      label: "일상",
      backgroundColor: "#FFE8E8", // 연분홍
      placeholder: "🏠",
      linkTo: "/story/select/character",
    },
    {
      id: "nature",
      label: "자연",
      backgroundColor: "#E8F5E8", // 연초록
      placeholder: "🌳",
      linkTo: "/story/select/character",
    },
    {
      id: "fantasy",
      label: "판타지",
      backgroundColor: "#E8D5FF", // 연보라
      placeholder: "🧙‍♂️",
      linkTo: "/story/select/character",
    },
    {
      id: "science",
      label: "과학기술",
      backgroundColor: "#E8F5FF", // 연파랑
      placeholder: "🚀",
      linkTo: "/story/select/character",
    },
    {
      id: "adventure",
      label: "모험",
      backgroundColor: "#FFF5E8", // 연주황
      placeholder: "⚔️",
      linkTo: "/story/select/character",
    },
  ];

  // 주제 클릭 핸들러
  const handleSubjectClick = (subjectId: string) => {
    console.log(`${subjectId} 주제 선택됨`);
    // TODO: 선택한 주제 저장 로직 추가
  };

  return (
    <MakeStoryLayout pageTitle="주제를 선택해주세요">
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>그림책 주제 선택</h1>
        <p>어떤 주제로 그림책을 만들까요?</p>

        {/* 주제 카드 1x5 행 레이아웃 */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "stretch",
            gap: "1.5rem",
            marginTop: "3rem",
            marginBottom: "2rem",
            flexWrap: "wrap",
            maxWidth: "1200px",
            margin: "3rem auto 2rem auto",
          }}
        >
          {subjects.map((subject) => (
            <CategoryCard
              key={subject.id}
              id={subject.id}
              label={subject.label}
              backgroundColor={subject.backgroundColor}
              placeholder={subject.placeholder}
              linkTo={subject.linkTo}
              onClick={() => handleSubjectClick(subject.id)}
              size="medium"
              variant="default"
            />
          ))}
        </div>

        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
            maxWidth: "600px",
            margin: "2rem auto",
          }}
        >
          <p>💡 주제를 선택하면 다음 단계로 이동합니다</p>
          <ul
            style={{
              textAlign: "left",
              maxWidth: "400px",
              margin: "1rem auto 0",
              fontSize: "0.9rem",
              color: "#666",
            }}
          >
            <li>
              <strong>일상</strong>: 가족, 친구, 학교 이야기
            </li>
            <li>
              <strong>자연</strong>: 동물, 식물, 계절 이야기
            </li>
            <li>
              <strong>판타지</strong>: 마법, 요정, 상상의 세계
            </li>
            <li>
              <strong>과학기술</strong>: 로봇, 우주, 미래 이야기
            </li>
            <li>
              <strong>모험</strong>: 탐험, 여행, 도전 이야기
            </li>
          </ul>
        </div>
      </div>
    </MakeStoryLayout>
  );
};

export default SelectSubjectPage;
