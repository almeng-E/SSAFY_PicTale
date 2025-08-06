import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";
import WordCard from "../../../components/atoms/WordCard";
import { useSelection } from "../../../hooks/useSelection";
import { useBook } from "../../../hooks/useBook";

const SelectObjectPage: React.FC = () => {
  const navigate = useNavigate();
  const selection = useSelection();
  const book = useBook();

  // 페이지 진입 시 단어 선택 모드인지 확인
  useEffect(() => {
    console.log(
      "Object 페이지 진입 - pending:",
      selection.state.pendingWordSelection
    );
  }, [selection.state.pendingWordSelection]);

  // 사물 배열
  const object_array = [
    { id: 1, text: "책", emoji: "📖", backgroundColor: "#F5F5DC" },
    { id: 2, text: "공", emoji: "⚽", backgroundColor: "#E0F6FF" },
    { id: 3, text: "꽃", emoji: "🌸", backgroundColor: "#FFE4E1" },
    { id: 4, text: "자전거", emoji: "🚲", backgroundColor: "#E6FFE6" },
    { id: 5, text: "모자", emoji: "👒", backgroundColor: "#FFF8DC" },
    { id: 6, text: "가방", emoji: "🎒", backgroundColor: "#E0E6FF" },
    { id: 7, text: "음식", emoji: "🍎", backgroundColor: "#FFE4E4" },
    { id: 8, text: "장난감", emoji: "🧸", backgroundColor: "#FFE0B2" },
  ];

  // 사물 선택 핸들러 - 단어 선택 모드와 일반 모드 구분
  const handleObjectSelect = (objectText: string) => {
    const selectedObject = object_array.find((o) => o.text === objectText);
    if (selectedObject) {
      // 단어 선택 모드인 경우
      if (selection.state.pendingWordSelection?.wordType === "object") {
        // BookContext에서 실제 단어 업데이트
        const pending = selection.state.pendingWordSelection;
        book.updateWord(
          pending.pageId,
          pending.sentenceId,
          pending.wordId,
          selectedObject
        );

        // 선택 완료 처리
        selection.completeWordSelection(selectedObject);

        // 원래 페이지로 돌아가기
        navigate(pending.returnPath);
      } else {
        // 일반 선택 모드
        selection.setObject(selectedObject);
      }
    }
  };

  return (
    <MakeStoryLayout pageTitle="사물을 선택해주세요">
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>사물 선택</h1>
        <p>이야기에 등장할 중요한 사물을 선택해주세요!</p>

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

        {/* 현재 선택된 사물 표시 */}
        {selection.state.currentSelections.object && (
          <div
            style={{
              marginBottom: "1rem",
              padding: "0.5rem 1rem",
              backgroundColor:
                selection.state.currentSelections.object.backgroundColor,
              borderRadius: "20px",
              display: "inline-block",
              fontSize: "0.9rem",
            }}
          >
            ✅ 선택됨: {selection.state.currentSelections.object.emoji}{" "}
            {selection.state.currentSelections.object.text}
          </div>
        )}

        {/* WordCard 그리드 (8개 사물) */}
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
          {object_array.map((object) => (
            <WordCard
              key={object.id}
              text={`${object.emoji} ${object.text}`}
              image={undefined}
              onClick={() => handleObjectSelect(object.text)}
              size={100}
            />
          ))}
        </div>

        {/* 선택 안내 메시지 */}
        <div
          style={{
            marginTop: "3rem",
            padding: "1.5rem",
            border: "2px dashed #32cd32",
            borderRadius: "15px",
            backgroundColor: "rgba(50, 205, 50, 0.05)",
            maxWidth: "800px",
            margin: "3rem auto",
          }}
        >
          <p style={{ color: "#666", fontSize: "1rem", margin: "0" }}>
            💡 사물을 선택하여 이야기를 더욱 풍부하게 만들어보세요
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
              📖 <strong>책</strong>: 지식과 상상의 세계
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              ⚽ <strong>공</strong>: 활동적이고 즐거운 놀이
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              🌸 <strong>꽃</strong>: 아름다움과 자연의 선물
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              🚲 <strong>자전거</strong>: 모험과 이동의 수단
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              👒 <strong>모자</strong>: 멋스러운 패션 아이템
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              🎒 <strong>가방</strong>: 소중한 물건을 담는 공간
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              🍎 <strong>음식</strong>: 맛있고 영양가 있는 먹거리
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              🧸 <strong>장난감</strong>: 함께 놀고 싶은 친구
            </p>
          </div>
        </div>
      </div>
    </MakeStoryLayout>
  );
};

export default SelectObjectPage;
