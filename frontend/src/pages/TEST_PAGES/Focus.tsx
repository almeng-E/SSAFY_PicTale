// src/pages/TEST_PAGES/Focus.tsx
import { useState } from "react";
import TestPagesLayout from "../../components/layouts/TestPagesLayout";
import TestModal from "../../components/modals/TestModal";

export default function Focus() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <TestPagesLayout
      headerLeft={
        <button
          style={{
            background: "none",
            border: "none",
            color: "white",
            cursor: "pointer",
          }}
          onClick={() => alert("메뉴")}
        >
          ☰ 메뉴
        </button>
      }
      headerCenter="🎯 집중 모드"
      // headerRight는 전달하지 않음 - 기본 네비게이션 사용
    >
      <div style={{ padding: "2rem" }}>
        <h1 style={{ color: "#333", marginBottom: "2rem" }}>
          집중 모드 페이지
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
            1차 상속 레이아웃
          </h2>
          <ul style={{ color: "#6c757d", lineHeight: "1.8" }}>
            <li>TestPagesLayout에서 기본 네비게이션 자동 적용</li>
            <li>개별 페이지에서 중복 코드 제거</li>
            <li>필요시 headerRight만 커스텀하면 됨</li>
          </ul>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          style={{
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            padding: "0.75rem 1.5rem",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          모달 테스트
        </button>
      </div>

      <TestModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </TestPagesLayout>
  );
}
