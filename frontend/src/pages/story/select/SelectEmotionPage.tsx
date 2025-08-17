import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";
import WordCard from "../../../components/atoms/WordCard";
import ScrollFadeContainer from "../../../components/ui/ScrollFadeContainer";
import { useSelection } from "../../../hooks/useSelection";
import { useBook } from "../../../hooks/useBook";
import { useWords } from "../../../hooks/useWords";
import { H4Black } from "../../../components/atoms/Typography";

const SelectEmotionPage: React.FC = () => {
  const navigate = useNavigate();
  const selection = useSelection();
  const book = useBook();

  // 감정 데이터 로드 (wordGroupId: 2)
  const {
    data: emotions,
    loading,
    error,
    refetch,
    imageCheckProgress,
    refreshWord,
  } = useWords({
    wordGroupId: 2,
    immediate: false,
  });

  useEffect(() => {
    try {
      const savedId = sessionStorage.getItem("pictale:lastSavedWordId");
      if (savedId) {
        const idNum = parseInt(savedId);
        if (!Number.isNaN(idNum)) {
          refreshWord(idNum);
        }
        sessionStorage.removeItem("pictale:lastSavedWordId");
      }
    } catch {
      // no-op
    }
  }, [refreshWord]);

  // 감정 선택 핸들러 - 이미지 여부만 체크
  const handleEmotionSelect = (emotionText: string) => {
    const selectedEmotion = emotions.find((e) => e.wordText === emotionText);
    if (!selectedEmotion) return;

    // 이미지가 없는 경우 그림 그리러 가기
    if (!selectedEmotion.imgUrl && !selectedEmotion.userDrawnImage) {
      navigate(`/draw/canvas/${selectedEmotion.wordId}`);
      return;
    }

    // 이미지가 있는 경우 선택 완료 후 스토리 생성으로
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
    } else {
      // 일반 선택 모드
      selection.setEmotion(selectedEmotion);
    }

    // 항상 스토리 생성 페이지로 이동
    navigate("/story/create", { replace: true });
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
        <H4Black>이야기에서 표현하고 싶은 감정을 선택해주세요!</H4Black>

        {loading && (
          <div>
            <p>불러오는 중...</p>
            {imageCheckProgress > 0 && imageCheckProgress < 100 && (
              <p style={{ fontSize: "0.9rem", color: "#666" }}>
                이미지 확인 중... {imageCheckProgress}%
              </p>
            )}
          </div>
        )}
        {error && (
          <div>
            <p style={{ color: "red" }}>불러오기에 실패했어요: {error}</p>
            <button onClick={() => refetch()}>다시 시도</button>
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
              {emotions.map((emotion) => (
                <WordCard
                  key={emotion.wordId}
                  text={emotion.wordText}
                  image={emotion.imgUrl || undefined}
                  userDrawnImage={emotion.userDrawnImage}
                  hasUserImage={emotion.hasUserImage}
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
