import React from "react";
import DrawItemLayout from "../../components/layouts/DrawItemLayout";

const DrawCharaterPage: React.FC = () => {
  const handleDelete = () => {
    // TODO: 캐릭터 그림 삭제 로직
    console.log("캐릭터 그림 삭제");
    if (window.confirm("정말로 삭제하시겠습니까?")) {
      // 삭제 API 호출
    }
  };

  return (
    <DrawItemLayout onDelete={handleDelete}>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>캐릭터 그리기</h1>
        <p>여기에서 캐릭터를 그리고 편집합니다.</p>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 캐릭터 그리기 캔버스 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>드로잉 캔버스</li>
            <li>캐릭터 템플릿</li>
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

export default DrawCharaterPage;
