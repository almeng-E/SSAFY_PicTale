import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";
import WordCard from "../../../components/atoms/WordCard";
import { useSelection } from "../../../hooks/useSelection";
import { useBook } from "../../../hooks/useBook";

const SelectActionPage: React.FC = () => {
  const navigate = useNavigate();
  const selection = useSelection();
  const book = useBook();

  // 페이지 진입 시 단어 선택 모드인지 확인
  useEffect(() => {
    console.log(
      "Action 페이지 진입 - pending:",
      selection.state.pendingWordSelection
    );
  }, [selection.state.pendingWordSelection]);

  // 행동 배열
  const action_array = [
    { id: 1, text: "뛰다", emoji: "🏃", backgroundColor: "#FFE4E1" },
    { id: 2, text: "웃다", emoji: "😄", backgroundColor: "#FFFFE0" },
    { id: 3, text: "울다", emoji: "😭", backgroundColor: "#E6F3FF" },
    { id: 4, text: "춤추다", emoji: "💃", backgroundColor: "#FFB6C1" },
    { id: 5, text: "노래하다", emoji: "🎵", backgroundColor: "#E0FFFF" },
    { id: 6, text: "그리다", emoji: "🎨", backgroundColor: "#E6E6FA" },
    { id: 7, text: "읽다", emoji: "📖", backgroundColor: "#F5F5DC" },
    { id: 8, text: "놀다", emoji: "🎮", backgroundColor: "#98FB98" },
  ];

  // 행동 선택 핸들러 - 단어 선택 모드와 일반 모드 구분
  const handleActionSelect = (actionText: string) => {
    const selectedAction = action_array.find((a) => a.text === actionText);
    if (selectedAction) {
      // 단어 선택 모드인 경우
      if (selection.state.pendingWordSelection?.wordType === "action") {
        // BookContext에서 실제 단어 업데이트
        const pending = selection.state.pendingWordSelection;
        book.updateWord(
          pending.pageId,
          pending.sentenceId,
          pending.wordId,
          selectedAction
        );

        // 선택 완료 처리
        selection.completeWordSelection(selectedAction);

        // 원래 페이지로 돌아가기
        navigate(pending.returnPath);
      } else {
        // 일반 선택 모드
        selection.setAction(selectedAction);
      }
    }
  };

  return (
    <MakeStoryLayout pageTitle="행동을 선택해주세요">
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>행동 선택</h1>
        <p>이야기에서 등장인물이 할 행동을 선택해주세요!</p>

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

        {/* 현재 선택된 행동 표시 */}
        {selection.state.currentSelections.action && (
          <div
            style={{
              marginBottom: "1rem",
              padding: "0.5rem 1rem",
              backgroundColor:
                selection.state.currentSelections.action.backgroundColor,
              borderRadius: "20px",
              display: "inline-block",
              fontSize: "0.9rem",
            }}
          >
            ✅ 선택됨: {selection.state.currentSelections.action.emoji}{" "}
            {selection.state.currentSelections.action.text}
          </div>
        )}

        {/* WordCard 그리드 (8개 행동) */}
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
          {action_array.map((action) => (
            <WordCard
              key={action.id}
              text={`${action.emoji} ${action.text}`}
              image={undefined}
              onClick={() => handleActionSelect(action.text)}
              size={100}
            />
          ))}
        </div>

        {/* 선택 안내 메시지 */}
        <div
          style={{
            marginTop: "3rem",
            padding: "1.5rem",
            border: "2px dashed #ffa500",
            borderRadius: "15px",
            backgroundColor: "rgba(255, 165, 0, 0.05)",
            maxWidth: "800px",
            margin: "3rem auto",
          }}
        >
          <p style={{ color: "#666", fontSize: "1rem", margin: "0" }}>
            💡 행동을 선택하여 이야기를 더욱 생동감 있게 만들어보세요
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
              🏃 <strong>뛰다</strong>: 활동적이고 역동적인 움직임
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              😄 <strong>웃다</strong>: 즐겁고 밝은 감정 표현
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              😭 <strong>울다</strong>: 슬프거나 감동적인 순간
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              💃 <strong>춤추다</strong>: 신나고 리드미컬한 표현
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              🎵 <strong>노래하다</strong>: 아름다운 음성 표현
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              🎨 <strong>그리다</strong>: 창의적이고 예술적인 활동
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              📖 <strong>읽다</strong>: 지적이고 학습적인 활동
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              🎮 <strong>놀다</strong>: 재미있고 즐거운 활동
            </p>
          </div>
        </div>
      </div>
    </MakeStoryLayout>
  );
};

export default SelectActionPage;
