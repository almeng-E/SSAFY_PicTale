import React from "react";
import { Link } from "react-router-dom";
import { Label } from "../../components/atoms/Typography";

const MyRoomPage: React.FC = () => {
  return (
    <div
      className="my-room-page"
      style={{ padding: "2rem", textAlign: "center" }}
    >
      <Label>내 방</Label>
      <h2>아직 레이아웃 미정!!!</h2>
      <h3>링크도 하드코딩된상태</h3>

      <div
        style={{
          display: "grid",
          gap: "1rem",
          maxWidth: "600px",
          margin: "2rem auto",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        }}
      >
        {/* 1. 단어 그리기 */}
        <Link
          to="/draw/select"
          style={{
            padding: "1.5rem",
            backgroundColor: "#4CAF50",
            color: "white",
            textDecoration: "none",
            borderRadius: "12px",
            transition: "transform 0.2s, box-shadow 0.2s",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
          }}
        >
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🎨</div>
          <div style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
            단어 그리기
          </div>
          <div style={{ fontSize: "0.9rem", opacity: 0.9 }}>
            재미있는 단어를 그려보세요
          </div>
        </Link>

        {/* 2. 그림책 만들기 */}
        <Link
          to="/story/select/subject"
          style={{
            padding: "1.5rem",
            backgroundColor: "#2196F3",
            color: "white",
            textDecoration: "none",
            borderRadius: "12px",
            transition: "transform 0.2s, box-shadow 0.2s",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
          }}
        >
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📚</div>
          <div style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
            그림책 만들기
          </div>
          <div style={{ fontSize: "0.9rem", opacity: 0.9 }}>
            나만의 그림책을 만들어보세요
          </div>
        </Link>

        {/* 3. 내 프로필 */}
        <Link
          to="/my/profile"
          style={{
            padding: "1.5rem",
            backgroundColor: "#9C27B0",
            color: "white",
            textDecoration: "none",
            borderRadius: "12px",
            transition: "transform 0.2s, box-shadow 0.2s",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
          }}
        >
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>👤</div>
          <div style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
            내 프로필
          </div>
          <div style={{ fontSize: "0.9rem", opacity: 0.9 }}>
            프로필을 확인하고 수정하세요
          </div>
        </Link>

        {/* 4. 내 피드 */}
        <Link
          to="/my/feeds"
          style={{
            padding: "1.5rem",
            backgroundColor: "#FF9800",
            color: "white",
            textDecoration: "none",
            borderRadius: "12px",
            transition: "transform 0.2s, box-shadow 0.2s",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
          }}
        >
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📝</div>
          <div style={{ fontSize: "1.2rem", fontWeight: "bold" }}>내 피드</div>
          <div style={{ fontSize: "0.9rem", opacity: 0.9 }}>
            내 활동 기록을 확인하세요
          </div>
        </Link>

        {/* 5. 내 북마크 */}
        <Link
          to="/my/bookmarks"
          style={{
            padding: "1.5rem",
            backgroundColor: "#795548",
            color: "white",
            textDecoration: "none",
            borderRadius: "12px",
            transition: "transform 0.2s, box-shadow 0.2s",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
          }}
        >
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🔖</div>
          <div style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
            내 북마크
          </div>
          <div style={{ fontSize: "0.9rem", opacity: 0.9 }}>
            저장한 작품들을 확인하세요
          </div>
        </Link>

        {/* 6. 전체 피드 */}
        <Link
          to="/community/feeds"
          style={{
            padding: "1.5rem",
            backgroundColor: "#607D8B",
            color: "white",
            textDecoration: "none",
            borderRadius: "12px",
            transition: "transform 0.2s, box-shadow 0.2s",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
          }}
        >
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🌐</div>
          <div style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
            전체 피드
          </div>
          <div style={{ fontSize: "0.9rem", opacity: 0.9 }}>
            친구들의 활동을 확인하세요
          </div>
        </Link>
      </div>
    </div>
  );
};

export default MyRoomPage;
