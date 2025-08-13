import React from "react";
import DrawItemLayout from "../../components/layouts/DrawItemLayout";
import WordCard from "../../components/atoms/WordCard";
import { useWords } from "../../hooks/useWords";
import ScrollFadeContainer from "../../components/ui/ScrollFadeContainer";
import { H4Black } from "../../components/atoms/Typography";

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

  const { data, loading, error, refetch, imageCheckProgress } = useWords({
    wordGroupId: 4,
  });

  return (
    <DrawItemLayout pageTitle="행동 그리기" onDelete={handleDelete}>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        {/* <h1>행동 그리기</h1> */}
        <H4Black>그리고 싶은 행동을 선택해주세요!</H4Black>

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

        {/* WordCard 배열 렌더링 */}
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
                linkTo={`/draw/canvas/${wordItem.wordId}`}
                size={100}
              />
            ))}
          </div>
        </ScrollFadeContainer>
      </div>
    </DrawItemLayout>
  );
};

export default DrawActionPage;
