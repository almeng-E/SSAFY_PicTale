import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";
import WordCard from "../../../components/atoms/WordCard";
import ScrollFadeContainer from "../../../components/ui/ScrollFadeContainer";
import { useSelection } from "../../../hooks/useSelection";
import { useBook } from "../../../hooks/useBook";
import { EMOTIONS, applyUIProps } from "../../../data";

const SelectEmotionPage: React.FC = () => {
  const navigate = useNavigate();
  const selection = useSelection();
  const book = useBook();

  // 페이지 진입 시 단어 선택 모드인지 확인
  useEffect(() => {
    // ...existing code...
  }, [selection.state.pendingWordSelection]);

  // 감정 선택 핸들러 - 단어 선택 모드와 일반 모드 구분
  const handleEmotionSelect = (emotionText: string) => {
    const selectedEmotion = EMOTIONS.find((e) => e.wordText === emotionText);
    if (selectedEmotion) {
      // 단어 선택 모드인 경우
      if (selection.state.pendingWordSelection?.wordType === "emotion") {
        // BookContext에서 실제 단어 추가
        const pending = selection.state.pendingWordSelection;
        book.addWordToSentence(
          pending.pageId,
          pending.sentenceId,
          selectedEmotion,
          "emotion"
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
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "2rem",
          textAlign: "center",
        }}
      >
        {/* 설명: 상단 고정 */}
        <h3 style={{ margin: 0, paddingBottom: "1rem" }}>
          이야기에서 표현하고 싶은 감정을 선택해주세요!
        </h3>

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
            {selection.state.currentSelections.emotion.wordText}
          </div>
        )}

        {/* 카드 영역: 페이지 중앙 정렬 */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
          }}
        >
          <ScrollFadeContainer maxHeight="60vh" style={{ width: "100%" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "2rem",
                flexWrap: "wrap",
                padding: "0 1rem 2rem",
                maxWidth: "1000px",
                margin: "0 auto",
              }}
            >
              {applyUIProps(EMOTIONS).map((emotion) => (
                <WordCard
                  key={emotion.wordId}
                  text={`${emotion.emoji} ${emotion.wordText}`}
                  image={emotion.imgUrl || undefined}
                  onClick={() => handleEmotionSelect(emotion.wordText)}
                  size={150}
                />
              ))}
            </div>
          </ScrollFadeContainer>
        </div>
      </div>
    </MakeStoryLayout>
  );
};

export default SelectEmotionPage;
