import React from "react";
import DrawItemLayout from "../../components/layouts/DrawItemLayout";
import WordCard from "../../components/atoms/WordCard";

const DrawCharaterPage: React.FC = () => {
  // 테스트용 캐릭터 단어 배열
  const test_character_array = [
    { id: 1, text: "공주", image: null },
    { id: 2, text: "기사", image: null },
    { id: 3, text: "마법사", image: null },
    { id: 4, text: "용사", image: null },
    { id: 5, text: "왕자", image: null },
    { id: 6, text: "요정", image: null },
  ];

  const handleDelete = () => {
    console.log("캐릭터 그림 삭제");
    if (window.confirm("정말로 삭제하시겠습니까?")) {
      // 삭제 API 호출k
    }
  };

  const handleCardClick = (word: string) => {
    console.log(`${word} 캐릭터 카드 클릭됨 - 캔버스로 이동`);
  };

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
          {test_character_array.map((wordItem) => (
            <WordCard
              key={wordItem.id}
              text={wordItem.text}
              image={wordItem.image || undefined}
              linkTo={`/draw/canvas/${wordItem.text}`}
              onClick={() => handleCardClick(wordItem.text)}
              size={100}
            />
          ))}
        </div>
      </div>
    </DrawItemLayout>
  );
};

export default DrawCharaterPage;
