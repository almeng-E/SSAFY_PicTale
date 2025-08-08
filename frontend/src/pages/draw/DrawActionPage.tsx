import React from "react";
import DrawItemLayout from "../../components/layouts/DrawItemLayout";
import WordCard from "../../components/atoms/WordCard";
import { useWords } from "../../hooks/useWords";

const DrawActionPage: React.FC = () => {
  const handleDelete = () => {
    // TODO: 액션 그림 삭제 로직
    // ...existing code...
    if (window.confirm("정말로 삭제하시겠습니까?")) {
      // 삭제 API 호출
    }
  };

  // 카드 클릭 핸들러 (추가 로직이 필요한 경우)
  // const handleCardClick = (word: string) => {
  //   // ...existing code...
  // };

  const { data, loading, error, refetch } = useWords({ wordGroupId: 4 });

  return (
    <DrawItemLayout pageTitle="행동 그리기" onDelete={handleDelete}>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>행동 그리기</h1>
        <p>그리고 싶은 행동을 선택해주세요!</p>

        {loading && <p>불러오는 중...</p>}
        {error && (
          <div>
            <p style={{ color: "red" }}>불러오기에 실패했어요: {error}</p>
            <button onClick={() => refetch()}>다시 시도</button>
          </div>
        )}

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
          {data.map((wordItem) => (
            <WordCard
              key={wordItem.wordId}
              text={`${wordItem.emoji} ${wordItem.wordText}`}
              image={wordItem.imgUrl || undefined}
              linkTo={`/draw/canvas/${wordItem.wordText}`} // 캔버스 페이지로 이동
              // onClick={() => handleCardClick(wordItem.wordText)} // 추가 로직
              size={100}
            />
          ))}
        </div>
      </div>
    </DrawItemLayout>
  );
};

export default DrawActionPage;
