import React, { useEffect, useState } from "react";
import DrawItemLayout from "../../components/layouts/DrawItemLayout";
import WordCard from "../../components/atoms/WordCard";
import { useWords } from "../../hooks/useWords";
import ScrollFadeContainer from "../../components/ui/ScrollFadeContainer";
import { H4Black } from "../../components/atoms/Typography";
import { WordsService } from "../../services/words.service";
import { useNotification } from "../../contexts/NotificationProvider";

const DrawActionPage: React.FC = () => {
  const [isDeleteMode, setIsDeleteMode] = useState(false);
  const {addNotification} = useNotification();

  const handleDelete = () => {
    setIsDeleteMode((prev) => !prev);
  };

  // 카드 클릭 핸들러 (추가 로직이 필요한 경우)
  // const handleCardClick = (word: string) => {
  //   // ...existing code...
  // };

  const { data, loading, error, refetch, imageCheckProgress, refreshWord } =
    useWords({
      wordGroupId: 4,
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

  const handleSelectWordToDelete = async (wordId: number, wordText: string) => {
    try {
      if (!window.confirm(`"${wordText}" 최신 그림을 삭제할까요?`)) return;
      // 최신 이미지 pop
      const detail = await WordsService.getWordById(wordId);
      const latest =
        detail.wordImage && detail.wordImage.length > 0
          ? detail.wordImage[detail.wordImage.length - 1]
          : null;
      if (!latest) {
        addNotification("삭제할 그림이 없어요.");
        setIsDeleteMode(false);
        return;
      }
      await WordsService.deleteWordImage(latest.wordImageId);
      addNotification("삭제되었어요.");
      setIsDeleteMode(false);
      await refreshWord(wordId);
    } catch (e) {
      console.error(e);
      addNotification("삭제 중 오류가 발생했어요.");
      setIsDeleteMode(false);
    }
  };

  return (
    <DrawItemLayout pageTitle="행동 그리기" onDelete={handleDelete}>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        {/* <h1>행동 그리기</h1> */}
        <H4Black>
          {isDeleteMode
            ? "삭제할 그림을 선택해주세요!"
            : "그리고 싶은 행동을 선택해주세요!"}
        </H4Black>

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

        <ScrollFadeContainer
          maxHeight={520}
          style={{ margin: "2rem auto", maxWidth: 900 }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "2rem",
              flexWrap: "wrap",
              paddingBottom: "2rem",
            }}
          >
            {data.map((wordItem) => (
              <WordCard
                key={wordItem.wordId}
                text={wordItem.wordText}
                image={wordItem.imgUrl || undefined}
                userDrawnImage={wordItem.userDrawnImage}
                hasUserImage={wordItem.hasUserImage}
                linkTo={
                  isDeleteMode ? undefined : `/draw/canvas/${wordItem.wordId}`
                }
                onClick={
                  isDeleteMode && !!wordItem.hasUserImage
                    ? () =>
                        handleSelectWordToDelete(
                          wordItem.wordId,
                          wordItem.wordText
                        )
                    : undefined
                }
                size={100}
                highlight={isDeleteMode && !!wordItem.hasUserImage}
              />
            ))}
          </div>
        </ScrollFadeContainer>
      </div>
    </DrawItemLayout>
  );
};

export default DrawActionPage;
