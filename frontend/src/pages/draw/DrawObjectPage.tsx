import React from "react";
import DrawItemLayout from "../../components/layouts/DrawItemLayout";
import WordCard from "../../components/atoms/WordCard";
import { useWords } from "../../hooks/useWords";
import ScrollFadeContainer from "../../components/ui/ScrollFadeContainer";

const DrawObjectPage: React.FC = () => {
  const handleDelete = () => {
    // ...existing code...
    if (window.confirm("정말로 삭제하시겠습니까?")) {
      // 삭제 API 호출
    }
  };

  // const handleCardClick = (word: string) => {
  //   // ...existing code...
  // };

  const { data, loading, error, refetch } = useWords({ wordGroupId: 3 });

  return (
    <DrawItemLayout pageTitle="사물 그리기" onDelete={handleDelete}>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>사물 그리기</h1>
        <p>그리고 싶은 사물을 선택해주세요!</p>

        {loading && <p>불러오는 중...</p>}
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
                text={`${wordItem.emoji} ${wordItem.wordText}`}
                image={wordItem.imgUrl || undefined}
                linkTo={`/draw/canvas/${wordItem.wordText}`}
                size={100}
              />
            ))}
          </div>
        </ScrollFadeContainer>
      </div>
    </DrawItemLayout>
  );
};

export default DrawObjectPage;
