import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";
import WordCard from "../../../components/atoms/WordCard";
import ScrollFadeContainer from "../../../components/ui/ScrollFadeContainer";
import { useSelection } from "../../../hooks/useSelection";
import { useBook } from "../../../hooks/useBook";
import { useWords } from "../../../hooks/useWords";
import { H4Black } from "../../../components/atoms/Typography";

const SelectCharacterPage: React.FC = () => {
  const navigate = useNavigate();
  const selection = useSelection();
  const book = useBook();

  // 등장인물 데이터 로드 (wordGroupId: 1)
  const {
    data: characters,
    loading,
    error,
    refetch,
    imageCheckProgress,
    refreshWord,
  } = useWords({
    wordGroupId: 1,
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

  // 등장인물 선택 핸들러 - 이미지 여부만 체크
  const handleCharacterSelect = (character: string) => {
    const selectedCharacter = characters.find((c) => c.wordText === character);
    if (!selectedCharacter) return;

    // 이미지가 없는 경우 그림 그리러 가기
    if (!selectedCharacter.imgUrl && !selectedCharacter.userDrawnImage) {
      navigate(`/draw/canvas/${selectedCharacter.wordId}`);
      return;
    }

    // 이미지가 있는 경우 선택 완료 후 스토리 생성으로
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
    } else {
      // 일반 선택 모드
      selection.setCharacter(selectedCharacter);
    }

    // 항상 스토리 생성 페이지로 이동
    navigate("/story/create", { replace: true });
  };

  return (
    <MakeStoryLayout pageTitle="등장인물을 선택해주세요">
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
        <H4Black>그림책의 주인공을 선택해주세요!</H4Black>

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
              {characters.map((character) => (
                <WordCard
                  key={character.wordId}
                  text={character.wordText}
                  image={character.imgUrl || undefined}
                  userDrawnImage={character.userDrawnImage}
                  hasUserImage={character.hasUserImage}
                  onClick={() => handleCharacterSelect(character.wordText)}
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

export default SelectCharacterPage;
