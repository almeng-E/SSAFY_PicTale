import TestPagesLayout from "../../components/layouts/TestPagesLayout";

export default function BlankPage() {
  // 이 페이지만 특별한 headerRight를 원함
  const customHeaderRight = (
    <div style={{ display: "flex", gap: "0.5rem" }}>
      <button
        style={{
          background: "rgba(255,255,255,0.2)",
          border: "none",
          color: "white",
          padding: "0.4rem 0.8rem",
          borderRadius: "4px",
          cursor: "pointer",
        }}
        onClick={() => alert("특별한 액션!")}
      >
        ⭐ 특별
      </button>
      <button
        style={{
          background: "rgba(255,255,255,0.2)",
          border: "none",
          color: "white",
          padding: "0.4rem 0.8rem",
          borderRadius: "4px",
          cursor: "pointer",
        }}
        onClick={() => window.history.back()}
      >
        ← 뒤로
      </button>
    </div>
  );

  return (
    <TestPagesLayout
      headerCenter="📄 빈 페이지"
      headerRight={customHeaderRight} // 커스텀 네비게이션 사용
    >
      <div
        style={{
          padding: "4rem",
          textAlign: "center",
          color: "#888",
          fontSize: "2rem",
        }}
      >
        <h1>커스텀 헤더를 가진 빈 페이지</h1>
        <p style={{ fontSize: "1rem", marginTop: "1rem", color: "#666" }}>
          이 페이지는 기본 네비게이션 대신 커스텀 버튼을 사용합니다.
        </p>
      </div>
    </TestPagesLayout>
  );
}
