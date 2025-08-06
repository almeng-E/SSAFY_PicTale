import React from "react";
import { useNavigate } from "react-router-dom";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";
import WordCard from "../../../components/atoms/WordCard";
import { useSelection } from "../../../hooks/useSelection";

const SelectTimelinePage: React.FC = () => {
  const navigate = useNavigate();
  const selection = useSelection();

  // 시간대 배열 (낮/밤 2개만)
  const timeline_array = [
    {
      id: 1,
      text: "낮",
      emoji: "☀️",
      backgroundColor: "#FFF8DC",
      image: null,
    },
    {
      id: 2,
      text: "밤",
      emoji: "🌙",
      backgroundColor: "#2F2F4F",
      image: null,
    },
  ];

  // 시간대 선택 핸들러 - 상태 저장만
  const handleTimelineSelect = (timelineText: string) => {
    const selectedTimeline = timeline_array.find(
      (t) => t.text === timelineText
    );
    if (selectedTimeline) {
      selection.setTimeline({
        id: selectedTimeline.id,
        text: selectedTimeline.text,
        emoji: selectedTimeline.emoji,
        backgroundColor: selectedTimeline.backgroundColor,
      });
    }
  }; // 이전 단계로 이동 (배경 선택)
  const handlePrevStep = () => {
    navigate("/story/select/background");
  };

  // 다음 단계로 이동 (책 만들기)
  const handleNextStep = () => {
    navigate("/story/create");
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
        ← 배경 선택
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
          backgroundColor: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "0.9rem",
          fontWeight: "bold",
          cursor: "pointer",
          transition: "background-color 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#218838";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "#28a745";
        }}
      >
        책 만들기 →
      </button>
    </div>
  );

  return (
    <MakeStoryLayout
      pageTitle="시간대를 선택해주세요"
      leftSidebar={leftSidebarContent}
      rightSidebar={rightSidebarContent}
    >
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>시간대 선택</h1>
        <p>이야기가 펼쳐질 시간대를 선택해주세요!</p>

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

        {/* 현재 선택된 시간대 표시 */}
        {selection.state.currentSelections.timeline && (
          <div
            style={{
              marginBottom: "1rem",
              padding: "0.5rem 1rem",
              backgroundColor:
                selection.state.currentSelections.timeline.backgroundColor,
              borderRadius: "20px",
              display: "inline-block",
              fontSize: "0.9rem",
              color:
                selection.state.currentSelections.timeline.id === 2
                  ? "white"
                  : "black", // 밤일 때 흰색 글자
            }}
          >
            ✅ 선택됨: {selection.state.currentSelections.timeline.emoji}{" "}
            {selection.state.currentSelections.timeline.text}
          </div>
        )}

        {/* WordCard 그리드 (낮/밤 2개) */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "4rem", // 2개만 있으니 간격을 더 넓게
            marginTop: "2rem",
            marginBottom: "2rem",
            flexWrap: "wrap",
            maxWidth: "600px",
            margin: "2rem auto",
          }}
        >
          {timeline_array.map((timeline) => (
            <WordCard
              key={timeline.id}
              text={`${timeline.emoji} ${timeline.text}`} // 이모지와 텍스트 함께 표시
              image={timeline.image || undefined}
              onClick={() => handleTimelineSelect(timeline.text)}
              size={120} // 2개만 있으니 조금 더 크게
            />
          ))}
        </div>

        {/* 선택 안내 메시지 */}
        <div
          style={{
            marginTop: "3rem",
            padding: "1.5rem",
            border: "2px dashed #4682b4",
            borderRadius: "15px",
            backgroundColor: "rgba(70, 130, 180, 0.05)",
            maxWidth: "500px",
            margin: "3rem auto",
          }}
        >
          <p style={{ color: "#666", fontSize: "1rem", margin: "0" }}>
            💡 시간대를 선택하고 오른쪽 버튼으로 책 만들기를 시작하세요
          </p>
          <div style={{ marginTop: "1rem", fontSize: "0.9rem", color: "#555" }}>
            <p style={{ margin: "0.5rem 0" }}>
              ☀️ <strong>낮</strong>: 밝고 활기찬 이야기
            </p>
            <p style={{ margin: "0.5rem 0" }}>
              🌙 <strong>밤</strong>: 신비롭고 환상적인 이야기
            </p>
          </div>
        </div>
      </div>
    </MakeStoryLayout>
  );
};

export default SelectTimelinePage;
