import React from "react";
import DrawItemLayout from "../../components/layouts/DrawItemLayout";
import WordCard from "../../components/atoms/WordCard";
import { CHARACTERS, applyUIProps } from "../../data";

const DrawCharaterPage: React.FC = () => {
  const handleDelete = () => {
    // ...existing code...
    if (window.confirm("정말로 삭제하시겠습니까?")) {
      // 삭제 API 호출k
    }
  };

  // const handleCardClick = (word: string) => {
  //   // ...existing code...
  // };

  return (
    <DrawItemLayout pageTitle="등장인물 그리기" onDelete={handleDelete}>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>등장인물 그리기</h1>
        <p>그리고 싶은 등장인물을 선택해주세요!</p>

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
          {applyUIProps(CHARACTERS).map((wordItem) => (
            <WordCard
              key={wordItem.wordId}
              text={wordItem.wordText}
              image={wordItem.imgUrl || undefined}
              linkTo={`/draw/canvas/${wordItem.wordText}`}
              // onClick={() => handleCardClick(wordItem.wordText)}
              size={100}
            />
          ))}
        </div>
      </div>
    </DrawItemLayout>
  );
};

export default DrawCharaterPage;
