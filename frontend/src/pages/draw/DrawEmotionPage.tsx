import React from "react";
import DrawItemLayout from "../../components/layouts/DrawItemLayout";
import WordCard from "../../components/atoms/WordCard";

const DrawEmotionPage: React.FC = () => {
  // 테스트용 감정 단어 배열
  const test_emotion_array = [
    { id: 1, text: "기쁨", image: null },
    { id: 2, text: "슬픔", image: null },
    { id: 3, text: "화남", image: null },
    { id: 4, text: "놀람", image: null },
    { id: 5, text: "사랑", image: null },
    { id: 6, text: "무서움", image: null },
  ];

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
          {test_emotion_array.map((wordItem) => (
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

        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 감정 그리기 캔버스 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>드로잉 캔버스</li>
            <li>감정 템플릿</li>
            <li>색상 팔레트</li>
            <li>브러시 도구</li>
            <li>레이어 관리</li>
            <li>저장/불러오기</li>
          </ul>
        </div>
      </div>
    </DrawItemLayout>
  );
};

export default DrawEmotionPage;
