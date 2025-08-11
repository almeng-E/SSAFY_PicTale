import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MakeStoryLayout from "../../../components/layouts/StoryMakeLayout";
import WordCard from "../../../components/atoms/WordCard";
import ScrollFadeContainer from "../../../components/ui/ScrollFadeContainer";
import { useSelection } from "../../../hooks/useSelection";
import { useBook } from "../../../hooks/useBook";
import { OBJECTS, applyUIProps } from "../../../data";

const SelectObjectPage: React.FC = () => {
  const navigate = useNavigate();
  const selection = useSelection();
  const book = useBook();

  // 페이지 진입 시 단어 선택 모드인지 확인
  useEffect(() => {
    // ...existing code...
  }, [selection.state.pendingWordSelection]);

  // 사물 선택 핸들러 - 단어 선택 모드와 일반 모드 구분
  const handleObjectSelect = (objectText: string) => {
    const selectedObject = OBJECTS.find((o) => o.wordText === objectText);
    if (selectedObject) {
      // 단어 선택 모드인 경우
      if (selection.state.pendingWordSelection?.wordType === "object") {
        // BookContext에서 실제 단어 추가
        const pending = selection.state.pendingWordSelection;
        book.addWordToSentence(
          pending.pageId,
          pending.sentenceId,
          selectedObject,
          "object"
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
          이야기에 등장할 중요한 사물을 선택해주세요!
        </h3>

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
            {selection.state.currentSelections.object.wordText}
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
              {applyUIProps(OBJECTS).map((object) => (
                <WordCard
                  key={object.wordId}
                  text={`${object.emoji} ${object.wordText}`}
                  image={object.imgUrl || undefined}
                  onClick={() => handleObjectSelect(object.wordText)}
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

export default SelectObjectPage;
