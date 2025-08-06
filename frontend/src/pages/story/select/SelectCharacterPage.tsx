import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";
import WordCard from "../../../components/atoms/WordCard";
import { useSelection } from "../../../hooks/useSelection";
import { useBook } from "../../../hooks/useBook";

const SelectCharacterPage: React.FC = () => {
  const navigate = useNavigate();
  const selection = useSelection();
  const book = useBook();

  // 페이지 진입 시 단어 선택 모드인지 확인
  useEffect(() => {
    console.log(
      "Character 페이지 진입 - pending:",
      selection.state.pendingWordSelection
    );
  }, [selection.state.pendingWordSelection]);

  // 테스트용 등장인물 배열 (DrawCharacterPage와 동일)
  const test_character_array = [
    { id: 1, text: "공주", image: null },
    { id: 2, text: "기사", image: null },
    { id: 3, text: "마법사", image: null },
    { id: 4, text: "용사", image: null },
    { id: 5, text: "왕자", image: null },
    { id: 6, text: "요정", image: null },
  ];

  // 등장인물 선택 핸들러 - 단어 선택 모드와 일반 모드 구분
  const handleCharacterSelect = (character: string) => {
    const selectedCharacter = test_character_array.find(
      (c) => c.text === character
    );
    if (selectedCharacter) {
      // 단어 선택 모드인 경우
      if (selection.state.pendingWordSelection?.wordType === "character") {
        // BookContext에서 실제 단어 추가
        const pending = selection.state.pendingWordSelection;
        book.addWordToSentence(
          pending.pageId,
          pending.sentenceId,
          selectedCharacter,
          "character"
        );

        // 선택 완료 처리
        selection.completeWordSelection(selectedCharacter);

        // 원래 페이지로 돌아가기
        navigate(pending.returnPath);
      } else {
        // 일반 선택 모드
        selection.setCharacter(selectedCharacter);
      }
    }
  };

  // 이전 단계로 이동 (시간대 선택)
  const handlePrevStep = () => {
    navigate("/story/select/timeline");
  };

  // 다음 단계로 이동 (생성하러 가기)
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
        ← 시간대 선택
      </button>
    </div>
  );

  // 우측 사이드바 - 다음 페이지 이동
  const rightSidebarContent = (
    <div style={{ padding: "1rem", textAlign: "center" }}>
      <h3 style={{ fontSize: "1rem", marginBottom: "1rem", color: "#333" }}>
        이전 단계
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
        스토리 <br />
        생성하러 가기!!
      </button>
    </div>
  );

  return (
    <MakeStoryLayout
      pageTitle="등장인물을 선택해주세요"
      leftSidebar={leftSidebarContent}
      rightSidebar={rightSidebarContent}
    >
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>등장인물 선택</h1>
        <p>그림책의 주인공을 선택해주세요!</p>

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

        {/* 현재 선택된 등장인물 표시 */}
        {selection.state.currentSelections.character && (
          <div
            style={{
              marginBottom: "1rem",
              padding: "0.5rem 1rem",
              backgroundColor: "#e8d5ff",
              borderRadius: "20px",
              display: "inline-block",
              fontSize: "0.9rem",
            }}
          >
            ✅ 선택됨: {selection.state.currentSelections.character.text}
          </div>
        )}

        {/* WordCard 그리드 (DrawCharacterPage와 동일한 스타일) */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "2rem",
            marginTop: "2rem",
            marginBottom: "2rem",
            flexWrap: "wrap",
            maxWidth: "800px",
            margin: "2rem auto",
          }}
        >
          {test_character_array.map((character) => (
            <WordCard
              key={character.id}
              text={character.text}
              image={character.image || undefined}
              onClick={() => handleCharacterSelect(character.text)}
              size={100}
            />
          ))}
        </div>

        {/* 선택 안내 메시지 */}
        <div
          style={{
            marginTop: "3rem",
            padding: "1.5rem",
            border: "2px dashed #b568d5",
            borderRadius: "15px",
            backgroundColor: "rgba(181, 104, 213, 0.05)",
            maxWidth: "500px",
            margin: "3rem auto",
          }}
        >
          <p style={{ color: "#666", fontSize: "1rem", margin: "0" }}>
            💡 등장인물을 선택하고 오른쪽 버튼으로 다음 단계로 이동하세요
          </p>
        </div>
      </div>
    </MakeStoryLayout>
  );
};

export default SelectCharacterPage;
