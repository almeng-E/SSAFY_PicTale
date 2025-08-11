import React from "react";
import { useNavigate } from "react-router-dom";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";
import WordCard from "../../../components/atoms/WordCard";
import { useSelection } from "../../../hooks/useSelection";
import { BACKGROUNDS } from "../../../data";

const SelectBackgroundPage: React.FC = () => {
  const navigate = useNavigate();
  const selection = useSelection();

  // 선택된 subject_id에 따라 배경 필터링
  const filteredBackgrounds = React.useMemo(() => {
    const currentSubject = selection.state.currentSelections.subject;
    if (!currentSubject) {
      return BACKGROUNDS; // subject가 선택되지 않았으면 모든 배경 보여주기
    }
    return BACKGROUNDS.filter(
      (background) => background.subject_id === currentSubject.subject_id
    );
  }, [selection.state.currentSelections.subject]);

  // 배경 선택 핸들러 - 상태 저장만
  const handleBackgroundSelect = (backgroundName: string) => {
    const selectedBackground = filteredBackgrounds.find(
      (b) => b.place_name_kr === backgroundName
    );
    if (selectedBackground) {
      // BackgroundData 구조 그대로 사용
      selection.setBackground(selectedBackground);
    }
    // 선택 즉시 다음 단계로 이동
    navigate("/story/select/timeline");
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
              backgroundColor: "lightblue",
              borderRadius: "20px",
              display: "inline-block",
              fontSize: "0.9rem",
            }}
          >
            ✅ 선택됨: 🏠{" "}
            {selection.state.currentSelections.background.place_name_kr}
          </div>
        )}

        {/* WordCard 그리드 - 선택된 주제에 맞는 배경들만 표시 */}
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
          {filteredBackgrounds.map((background) => (
            <WordCard
              key={background.place_id}
              text={background.place_name_kr} // 이모지 제거
              image={background.img}
              onClick={() => handleBackgroundSelect(background.place_name_kr)}
              size={120} // 크기도 좀 더 크게
            />
          ))}
        </div>

        {/* 선택 안내 메시지 - 현재 주제에 맞는 배경들만 안내 */}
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
            💡 {selection.state.currentSelections.subject?.label || "주제"} 관련
            배경을 선택하고 오른쪽 버튼으로 다음 단계로 이동하세요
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
            {filteredBackgrounds.map((background) => (
              <p key={background.place_id} style={{ margin: "0.2rem 0" }}>
                � <strong>{background.place_name_kr}</strong>
              </p>
            ))}
          </div>
        </div>
      </div>
    </MakeStoryLayout>
  );
};

export default SelectBackgroundPage;
