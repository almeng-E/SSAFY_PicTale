import { useState } from "react";
import TestPagesLayout from "../../components/layouts/TestPagesLayout";
import TestModal from "../../components/modals/TestModal";

function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const headerLeft = (
    <button
      style={{
        background: "none",
        border: "none",
        color: "white",
        cursor: "pointer",
        fontSize: "1rem",
      }}
      onClick={() => alert("메뉴 클릭!")}
    >
      🍔 메뉴
    </button>
  );

  const headerCenter = "🏠 홈 페이지";

  // headerRight는 전달하지 않음 → 기본 네비게이션 사용

  const leftSidebar = (
    <div
      style={{
        background: "linear-gradient(45deg, #ff6b6b, #ee5a52)",
        color: "white",
        padding: "1rem",
        borderRadius: "8px",
        textAlign: "center",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <div>🔥</div>
      <div style={{ fontSize: "0.8rem", marginTop: "0.5rem" }}>핫이슈</div>
    </div>
  );

  const rightSidebar = (
    <div
      style={{
        background: "linear-gradient(45deg, #4ecdc4, #44a08d)",
        color: "white",
        padding: "1rem",
        borderRadius: "8px",
        textAlign: "center",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <div>📊</div>
      <div style={{ fontSize: "0.8rem", marginTop: "0.5rem" }}>통계</div>
    </div>
  );

  const footerItems = [
    <span
      key="home"
      onClick={() => alert("홈 클릭!")}
      style={{ cursor: "pointer" }}
    >
      🏠 홈
    </span>,
    <span
      key="search"
      onClick={() => alert("검색 클릭!")}
      style={{ cursor: "pointer" }}
    >
      🔍 검색
    </span>,
    <span
      key="notification"
      onClick={() => alert("알림 클릭!")}
      style={{ cursor: "pointer" }}
    >
      🔔 알림
    </span>,
    <span
      key="profile"
      onClick={() => alert("프로필 클릭!")}
      style={{ cursor: "pointer" }}
    >
      👤 프로필
    </span>,
  ];

  return (
    <TestPagesLayout
      headerLeft={headerLeft}
      headerCenter={headerCenter}
      // headerRight는 전달하지 않음 - 기본 네비게이션 사용
      leftSidebar={leftSidebar}
      rightSidebar={rightSidebar}
      footerItems={footerItems}
    >
      <div style={{ padding: "2rem" }}>
        <h1 style={{ color: "#333", marginBottom: "1rem" }}>
          홈: 1차 상속 레이아웃 테스트
        </h1>
        <p style={{ color: "#666", lineHeight: "1.6" }}>
          이제 <strong>TestPagesLayout</strong>을 사용합니다!
          <br />
          섹션별 공통 네비게이션이 자동으로 적용됩니다.
        </p>

        <button
          onClick={() => setIsModalOpen(true)}
          style={{
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            padding: "0.75rem 1.5rem",
            borderRadius: "4px",
            cursor: "pointer",
            marginTop: "1rem",
          }}
        >
          모달 테스트
        </button>

        <TestModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </div>
    </TestPagesLayout>
  );
}

export default Home;
