import React from "react";
import DrawItemLayout from "../../components/layouts/DrawItemLayout";

const DrawObjectPage: React.FC = () => {
  const handleDelete = () => {
    // TODO: 오브젝트 그림 삭제 로직
    console.log("오브젝트 그림 삭제");
    if (window.confirm("정말로 삭제하시겠습니까?")) {
      // 삭제 API 호출
    }
  };

  return (
    <DrawItemLayout onDelete={handleDelete}>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>오브젝트 그리기</h1>
        <p>여기에서 오브젝트를 그리고 편집합니다.</p>
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 오브젝트 그리기 캔버스 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>드로잉 캔버스</li>
            <li>도형 도구</li>
            <li>텍스처 브러시</li>
            <li>변형 도구</li>
            <li>그리드/가이드</li>
            <li>오브젝트 라이브러리</li>
          </ul>
        </div>
      </div>
    </DrawItemLayout>
  );
};

export default DrawObjectPage;
