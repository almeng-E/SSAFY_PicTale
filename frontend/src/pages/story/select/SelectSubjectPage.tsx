import React from "react";
import { useNavigate } from "react-router-dom";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";
import CategoryCard from "../../../components/atoms/CategoryCard";
import { useSelection } from "../../../hooks/useSelection";

const SelectSubjectPage: React.FC = () => {
  const navigate = useNavigate();
  const selection = useSelection();

  // 주제 데이터 배열
  const subjects = [
    {
      id: "daily",
      label: "일상",
      backgroundColor: "#FFE8E8", // 연분홍
      placeholder: "🏠",
    },
    {
      id: "nature",
      label: "자연",
      backgroundColor: "#E8F5E8", // 연초록
      placeholder: "🌳",
    },
    {
      id: "fantasy",
      label: "판타지",
      backgroundColor: "#E8D5FF", // 연보라
      placeholder: "🧙‍♂️",
    },
    {
      id: "science",
      label: "과학기술",
      backgroundColor: "#E8F5FF", // 연파랑
      placeholder: "🚀",
    },
    {
      id: "adventure",
      label: "모험",
      backgroundColor: "#FFF5E8", // 연주황
      placeholder: "⚔️",
    },
  ];

  // 주제 클릭 핸들러 - 상태 저장만
  const handleSubjectClick = (subjectId: string) => {
    const selectedSubject = subjects.find((s) => s.id === subjectId);
    if (selectedSubject) {
      selection.setSubject({
        id: selectedSubject.id,
        label: selectedSubject.label,
        backgroundColor: selectedSubject.backgroundColor,
        placeholder: selectedSubject.placeholder,
      });
    }
  }; // 다음 단계로 이동하는 핸들러
  const handleNextStep = () => {
    navigate("/story/select/background");
  };

  // 우측 사이드바 컨텐츠
  const rightSidebarContent = (
    <div style={{ padding: "1rem", textAlign: "center" }}>
      <h3 style={{ fontSize: "1rem", marginBottom: "1rem", color: "#333" }}>
        선택 진행상황
      </h3>
      <div style={{ fontSize: "0.9rem", color: "#666", marginBottom: "1rem" }}>
        <div>1. 주제 선택 ← 현재</div>
        <div>2. 배경 선택</div>
        <div>3. 시간대 선택</div>
        <div>4. 책 만들기</div>
      </div>

      {selection.state.currentSelections.subject && (
        <button
          onClick={handleNextStep}
          style={{
            width: "100%",
            padding: "0.8rem 1rem",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "0.9rem",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "background-color 0.2s",
          }}
        >
          배경 선택 →
        </button>
      )}
    </div>
  );

  return (
    <MakeStoryLayout
      pageTitle="주제를 선택해주세요"
      rightSidebar={rightSidebarContent}
    >
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>그림책 주제 선택</h1>
        <p>어떤 주제로 그림책을 만들까요?</p>

        {/* 현재 선택된 주제 표시 */}
        {selection.state.currentSelections.subject && (
          <div
            style={{
              marginBottom: "1rem",
              padding: "0.5rem 1rem",
              backgroundColor:
                selection.state.currentSelections.subject.backgroundColor,
              borderRadius: "20px",
              display: "inline-block",
              fontSize: "0.9rem",
            }}
          >
            ✅ 선택됨: {selection.state.currentSelections.subject.label}{" "}
            {selection.state.currentSelections.subject.placeholder}
          </div>
        )}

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
              onClick={() => handleSubjectClick(subject.id)}
              size="medium"
              variant={
                selection.state.currentSelections.subject?.id === subject.id
                  ? "rounded"
                  : "default"
              }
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
          <p>💡 주제를 선택하고 오른쪽 버튼으로 다음 단계로 이동하세요</p>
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
