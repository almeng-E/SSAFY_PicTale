import React from "react";
import DrawItemLayout from "../../components/layouts/DrawItemLayout";
import WordCard from "../../components/atoms/WordCard";
import { EMOTIONS, applyUIProps } from "../../data";

const DrawEmotionPage: React.FC = () => {
  const handleDelete = () => {
    // TODO: 감정 그림 삭제 로직
    console.log("감정 그림 삭제");
    if (window.confirm("정말로 삭제하시겠습니까?")) {
      // 삭제 API 호출
    }
  };

  const handleCardClick = (word: string) => {
    console.log(`${word} 감정 카드 클릭됨 - 캔버스로 이동`);
  };

  return (
    <DrawItemLayout pageTitle="감정 그리기" onDelete={handleDelete}>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>감정 그리기</h1>
        <p>그리고 싶은 감정을 선택해주세요!</p>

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
          {applyUIProps(EMOTIONS).map((wordItem) => (
            <WordCard
              key={wordItem.wordId}
              text={`${wordItem.emoji} ${wordItem.wordText}`}
              image={wordItem.imgUrl || undefined}
              linkTo={`/draw/canvas/${wordItem.wordText}`}
              onClick={() => handleCardClick(wordItem.wordText)}
              size={100}
            />
          ))}
        </div>
      </div>
    </DrawItemLayout>
  );
};

export default DrawEmotionPage;
