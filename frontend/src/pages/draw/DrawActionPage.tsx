import React from "react";
import DrawItemLayout from "../../components/layouts/DrawItemLayout";
import WordCard from "../../components/atoms/WordCard";
import { ACTIONS, applyUIProps } from "../../data";

const DrawActionPage: React.FC = () => {
  const handleDelete = () => {
    // TODO: 액션 그림 삭제 로직
    console.log("액션 그림 삭제");
    if (window.confirm("정말로 삭제하시겠습니까?")) {
      // 삭제 API 호출
    }
  };

  // 카드 클릭 핸들러 (추가 로직이 필요한 경우)
  const handleCardClick = (word: string) => {
    console.log(`${word} 카드 클릭됨 - 캔버스로 이동`);
  };

  return (
    <DrawItemLayout pageTitle="행동 그리기" onDelete={handleDelete}>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>행동 그리기</h1>
        <p>그리고 싶은 행동을 선택해주세요!</p>

        {/* WordCard 배열 렌더링 */}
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
          {applyUIProps(ACTIONS).map((wordItem) => (
            <WordCard
              key={wordItem.wordId}
              text={`${wordItem.emoji} ${wordItem.wordText}`}
              image={wordItem.imgUrl || undefined}
              linkTo={`/draw/canvas/${wordItem.wordText}`} // 캔버스 페이지로 이동
              onClick={() => handleCardClick(wordItem.wordText)} // 추가 로직
              size={100}
            />
          ))}
        </div>
      </div>
    </DrawItemLayout>
  );
};

export default DrawActionPage;
