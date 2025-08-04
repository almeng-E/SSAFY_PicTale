import React from "react";
import CenterLayout from "../../components/layouts/core-layouts/CenterLayout";

export default function Center() {
  const leftSlot = (
    <div>
      <h3 style={{ color: "#495057", marginBottom: "1rem" }}>왼쪽 영역</h3>
      <p style={{ color: "#6c757d" }}>
        CenterLayout은 독립적인 레이아웃입니다.
      </p>
    </div>
  );

  const centerSlot = (
    <div>
      <h1 style={{ color: "#333", marginBottom: "2rem" }}>
        CenterLayout 테스트
      </h1>
      <div
        style={{
          backgroundColor: "#f8f9fa",
          padding: "2rem",
          borderRadius: "8px",
          marginBottom: "2rem",
        }}
      >
        <h2 style={{ color: "#495057", marginBottom: "1rem" }}>
          1:2:1 레이아웃
        </h2>
        <p style={{ color: "#6c757d", lineHeight: "1.8" }}>
          이 레이아웃은 <strong>1:2:1 비율</strong>로 3개 영역을 나눕니다.
        </p>
      </div>
    </div>
  );

  const rightSlot = (
    <div>
      <h3 style={{ color: "#495057", marginBottom: "1rem" }}>오른쪽 영역</h3>
      <p style={{ color: "#6c757d" }}>독립적인 레이아웃 구조입니다.</p>
    </div>
  );

  return (
    <CenterLayout
      leftSlot={leftSlot}
      centerSlot={centerSlot}
      rightSlot={rightSlot}
    />
  );
}
