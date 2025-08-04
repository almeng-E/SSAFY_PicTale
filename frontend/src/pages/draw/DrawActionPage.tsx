import React from "react";
import DrawItemLayout from "../../components/layouts/DrawItemLayout";

const DrawActionPage: React.FC = () => {
  const handleDelete = () => {
    // TODO: 액션 그림 삭제 로직
    console.log("액션 그림 삭제");
    if (window.confirm("정말로 삭제하시겠습니까?")) {
      // 삭제 API 호출
    }
  };

  return (
    <DrawItemLayout onDelete={handleDelete}>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>액션 그리기</h1>
        <p>여기에서 액션과 동작을 그리고 편집합니다.</p>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 액션 그리기 캔버스 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>애니메이션 캔버스</li>
            <li>타임라인 편집기</li>
            <li>키프레임 관리</li>
            <li>동작 템플릿</li>
            <li>온ion 스킨</li>
            <li>프리뷰 재생</li>
          </ul>
        </div>
      </div>
    </DrawItemLayout>
  );
};

export default DrawActionPage;
