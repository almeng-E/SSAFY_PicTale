import React from "react";
import DrawItemLayout from "../../components/layouts/DrawItemLayout";
import WordCard from "../../components/atoms/WordCard";

const DrawActionPage: React.FC = () => {
  // 테스트용 단어 배열 (나중에 API 데이터로 교체)
  const test_word_array = [
    { id: 1, text: "뛰기", image: null },
    { id: 2, text: "춤추기", image: null },
    { id: 3, text: "점프", image: null },
    { id: 4, text: "걷기", image: null },
    { id: 5, text: "달리기", image: null },
    { id: 6, text: "수영", image: null },
  ];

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
          {test_word_array.map((wordItem) => (
            <WordCard
              key={wordItem.id}
              text={wordItem.text}
              image={wordItem.image || undefined} // null이면 undefined로 변환
              linkTo={`/draw/canvas/${wordItem.text}`} // 캔버스 페이지로 이동
              onClick={() => handleCardClick(wordItem.text)} // 추가 로직
              size={100}
            />
          ))}
        </div>

        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 액션 그리기 캔버스 구현</p>
          <p>현재 {test_word_array.length}개의 행동 단어가 있습니다.</p>
          <p>각 카드를 클릭하면 해당 단어의 그리기 캔버스로 이동합니다.</p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>뛰기 → /draw/canvas/뛰기</li>
            <li>춤추기 → /draw/canvas/춤추기</li>
            <li>점프 → /draw/canvas/점프</li>
            <li>걷기 → /draw/canvas/걷기</li>
            <li>달리기 → /draw/canvas/달리기</li>
            <li>수영 → /draw/canvas/수영</li>
          </ul>
        </div>
      </div>
    </DrawItemLayout>
  );
};

export default DrawActionPage;
