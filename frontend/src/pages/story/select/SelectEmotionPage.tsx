import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";
import WordCard from "../../../components/atoms/WordCard";
import { useSelection } from "../../../hooks/useSelection";
import { useBook } from "../../../hooks/useBook";

const SelectEmotionPage: React.FC = () => {
  const navigate = useNavigate();
  const selection = useSelection();
  const book = useBook();

  // 페이지 진입 시 단어 선택 모드인지 확인
  useEffect(() => {
    console.log(
      "Emotion 페이지 진입 - pending:",
      selection.state.pendingWordSelection
    );
  }, [selection.state.pendingWordSelection]);

  // 감정 배열
  const emotion_array = [
    { id: 1, text: "기쁨", emoji: "😊", backgroundColor: "#FFFFE0" },
    { id: 2, text: "슬픔", emoji: "😢", backgroundColor: "#E6F3FF" },
    { id: 3, text: "화남", emoji: "😠", backgroundColor: "#FFE4E1" },
    { id: 4, text: "놀라움", emoji: "😲", backgroundColor: "#F0E68C" },
    { id: 5, text: "두려움", emoji: "😨", backgroundColor: "#E6E6FA" },
    { id: 6, text: "사랑", emoji: "🥰", backgroundColor: "#FFB6C1" },
    { id: 7, text: "호기심", emoji: "🤔", backgroundColor: "#E0FFFF" },
    { id: 8, text: "자신감", emoji: "😎", backgroundColor: "#98FB98" },
  ];

  // 감정 선택 핸들러 - 단어 선택 모드와 일반 모드 구분
  const handleEmotionSelect = (emotionText: string) => {
    const selectedEmotion = emotion_array.find((e) => e.text === emotionText);
    if (selectedEmotion) {
      // 단어 선택 모드인 경우
      if (selection.state.pendingWordSelection?.wordType === "emotion") {
        // BookContext에서 실제 단어 업데이트
        const pending = selection.state.pendingWordSelection;
        book.updateWord(
          pending.pageId,
          pending.sentenceId,
          pending.wordId,
          selectedEmotion
        );

        // 선택 완료 처리
        selection.completeWordSelection(selectedEmotion);

        // 원래 페이지로 돌아가기
        navigate(pending.returnPath);
      } else {
        // 일반 선택 모드
        selection.setEmotion(selectedEmotion);
      }
    }
  };

  return (
    <MakeStoryLayout pageTitle="감정을 선택해주세요">
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>감정 선택</h1>
        <p>이야기에서 표현하고 싶은 감정을 선택해주세요!</p>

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

        {/* 현재 선택된 감정 표시 */}
        {selection.state.currentSelections.emotion && (
          <div
            style={{
              marginBottom: "1rem",
              padding: "0.5rem 1rem",
              backgroundColor:
                selection.state.currentSelections.emotion.backgroundColor,
              borderRadius: "20px",
              display: "inline-block",
              fontSize: "0.9rem",
            }}
          >
            ✅ 선택됨: {selection.state.currentSelections.emotion.emoji}{" "}
            {selection.state.currentSelections.emotion.text}
          </div>
        )}

        {/* WordCard 그리드 (8개 감정) */}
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
          {emotion_array.map((emotion) => (
            <WordCard
              key={emotion.id}
              text={`${emotion.emoji} ${emotion.text}`}
              image={undefined}
              onClick={() => handleEmotionSelect(emotion.text)}
              size={100}
            />
          ))}
        </div>

        {/* 선택 안내 메시지 */}
        <div
          style={{
            marginTop: "3rem",
            padding: "1.5rem",
            border: "2px dashed #ff69b4",
            borderRadius: "15px",
            backgroundColor: "rgba(255, 105, 180, 0.05)",
            maxWidth: "800px",
            margin: "3rem auto",
          }}
        >
          <p style={{ color: "#666", fontSize: "1rem", margin: "0" }}>
            💡 감정을 선택하여 이야기에 생동감을 불어넣어보세요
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
              😊 <strong>기쁨</strong>: 밝고 즐거운 이야기
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              😢 <strong>슬픔</strong>: 감동적인 눈물의 이야기
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              😠 <strong>화남</strong>: 갈등과 해결의 이야기
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              😲 <strong>놀라움</strong>: 예상치 못한 반전
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              😨 <strong>두려움</strong>: 스릴 넘치는 모험
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              🥰 <strong>사랑</strong>: 따뜻한 마음의 이야기
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              🤔 <strong>호기심</strong>: 탐구하고 발견하는 즐거움
            </p>
            <p style={{ margin: "0.2rem 0" }}>
              😎 <strong>자신감</strong>: 당당하고 멋진 주인공
            </p>
          </div>
        </div>
      </div>
    </MakeStoryLayout>
  );
};

export default SelectEmotionPage;
