import React from "react";
import { useNavigate } from "react-router-dom";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";
import WordCard from "../../../components/atoms/WordCard";
import { useSelection } from "../../../hooks/useSelection";

const SelectBackgroundPage: React.FC = () => {
  const navigate = useNavigate();
  const selection = useSelection();

  // 배경 배열 (8개)
  const background_array = [
    { id: 1, text: "집", emoji: "🏠", backgroundColor: "#FFF0F5" },
    { id: 2, text: "유치원", emoji: "🏫", backgroundColor: "#F0F8FF" },
    { id: 3, text: "도서관", emoji: "📚", backgroundColor: "#F5F5DC" },
    { id: 4, text: "놀이터", emoji: "🛝", backgroundColor: "#F0FFFF" },
    { id: 5, text: "시골", emoji: "🌾", backgroundColor: "#F5FFFA" },
    { id: 6, text: "도시", emoji: "🏙️", backgroundColor: "#F8F8FF" },
    { id: 7, text: "식당", emoji: "🍽️", backgroundColor: "#FFF8DC" },
    { id: 8, text: "길", emoji: "🛤️", backgroundColor: "#F0F0F0" },
  ];

  // 배경 선택 핸들러 - 상태 저장만
  const handleBackgroundSelect = (backgroundText: string) => {
    const selectedBackground = background_array.find(
      (b) => b.text === backgroundText
    );
    if (selectedBackground) {
      selection.setBackground({
        id: selectedBackground.id,
        text: selectedBackground.text,
        emoji: selectedBackground.emoji,
        backgroundColor: selectedBackground.backgroundColor,
      });
    }
  }; // 이전 단계로 이동 (주제 선택)
  const handlePrevStep = () => {
    navigate("/story/select/subject");
  };

  // 다음 단계로 이동 (시간대 선택)
  const handleNextStep = () => {
    navigate("/story/select/timeline");
  };

  // 좌측 사이드바 - 이전 페이지 이동
  const leftSidebarContent = (
    <div style={{ padding: "1rem", textAlign: "center" }}>
      <h3 style={{ fontSize: "1rem", marginBottom: "1rem", color: "#333" }}>
        이전 단계
      </h3>
      <button
        onClick={handlePrevStep}
        style={{
          width: "100%",
          padding: "0.8rem 1rem",
          backgroundColor: "#6c757d",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "0.9rem",
          fontWeight: "bold",
          cursor: "pointer",
          transition: "background-color 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#5a6268";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "#6c757d";
        }}
      >
        ← 주제 선택
      </button>
    </div>
  );

  // 우측 사이드바 - 다음 페이지 이동
  const rightSidebarContent = (
    <div style={{ padding: "1rem", textAlign: "center" }}>
      <h3 style={{ fontSize: "1rem", marginBottom: "1rem", color: "#333" }}>
        다음 단계
      </h3>
      <button
        onClick={handleNextStep}
        style={{
          width: "100%",
          padding: "0.8rem 1rem",
          backgroundColor: "#6c757d",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "0.9rem",
          fontWeight: "bold",
          cursor: "pointer",
          transition: "background-color 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#5a6268";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "#6c757d";
        }}
      >
        시간대 선택 →
      </button>
    </div>
  );

  return (
    <MakeStoryLayout
      pageTitle="배경을 선택해주세요"
      leftSidebar={leftSidebarContent}
      rightSidebar={rightSidebarContent}
    >
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>배경 선택</h1>
        <p>이야기가 펼쳐질 배경을 선택해주세요!</p>

        {/* 현재까지의 선택 상태 요약 표시 */}
        {selection.getSelectionsSummary().length > 0 && (
          <div
            style={{
              marginBottom: "1rem",
              padding: "1rem",
              backgroundColor: "#f0f8ff",
              borderRadius: "10px",
              fontSize: "0.9rem",
              color: "#333",
            }}
          >
            <strong>현재 선택:</strong>
            <ul
              style={{
                margin: "0.5rem 0 0 0",
                padding: "0",
                listStyle: "none",
              }}
            >
              {selection.getSelectionsSummary().map((item, index) => (
                <li key={index}>• {item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* 현재 선택된 배경 표시 */}
        {selection.state.currentSelections.background && (
          <div
            style={{
              marginBottom: "1rem",
              padding: "0.5rem 1rem",
              backgroundColor:
                selection.state.currentSelections.background.backgroundColor,
              borderRadius: "20px",
              display: "inline-block",
              fontSize: "0.9rem",
            }}
          >
            ✅ 선택됨: {selection.state.currentSelections.background.emoji}{" "}
            {selection.state.currentSelections.background.text}
          </div>
        )}

        {/* WordCard 그리드 (8개 배경) */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "2rem",
            marginTop: "2rem",
            marginBottom: "2rem",
            flexWrap: "wrap",
            maxWidth: "1000px",
            margin: "2rem auto",
          }}
        >
          {background_array.map((background) => (
            <WordCard
              key={background.id}
              text={`${background.emoji} ${background.text}`} // 이모지와 텍스트 함께 표시
              image={undefined}
              onClick={() => handleBackgroundSelect(background.text)}
              size={100}
            />
          ))}
        </div>

        {/* 선택 안내 메시지 */}
        <div
          style={{
            marginTop: "3rem",
            padding: "1.5rem",
            border: "2px dashed #ff6b35",
            borderRadius: "15px",
            backgroundColor: "rgba(255, 107, 53, 0.05)",
            maxWidth: "800px",
            margin: "3rem auto",
          }}
        >
          <p style={{ color: "#666", fontSize: "1rem", margin: "0" }}>
            💡 배경을 선택하고 오른쪽 버튼으로 다음 단계로 이동하세요
          </p>
          <div
            style={{
              marginTop: "1rem",
              fontSize: "0.9rem",
              color: "#555",
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "0.5rem",
            }}
          >
            <p style={{ margin: "0.2rem 0" }}>
              🏠 <strong>집</strong>: 따뜻한 가정 이야기
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              🏫 <strong>유치원</strong>: 친구들과의 즐거운 시간
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              📚 <strong>도서관</strong>: 조용하고 신비로운 공간
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              🛝 <strong>놀이터</strong>: 활동적이고 즐거운 장소
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              🌾 <strong>시골</strong>: 자연과 함께하는 이야기
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              🏙️ <strong>도시</strong>: 현대적이고 역동적인 공간
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              🍽️ <strong>식당</strong>: 맛있는 음식과 만남
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              🛤️ <strong>길</strong>: 모험과 여행의 시작
            </p>
          </div>
        </div>
      </div>
    </MakeStoryLayout>
  );
};

export default SelectBackgroundPage;
