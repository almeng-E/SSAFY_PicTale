import React from "react";
import CommunityLayout from "../../components/layouts/CommunityLayout";

interface UserProfilePageProps {
  nickname?: string; // 프로필 주인의 닉네임
}

const UserProfilePage: React.FC<UserProfilePageProps> = ({
  nickname = "사용자", // 기본값
}) => {
  return (
    <CommunityLayout pageTitle={`${nickname}의 프로필`}>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>{nickname}의 프로필</h1>
        <p>{nickname}님의 상세 프로필을 확인해보세요!</p>

        <div
          style={{
            marginTop: "2rem",
            padding: "2rem",
            border: "2px solid #6c5ce7",
            borderRadius: "12px",
            backgroundColor: "#f8f7ff",
          }}
        >
          <div style={{ marginBottom: "1.5rem" }}>
            <div
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                backgroundColor: "#ddd",
                margin: "0 auto 1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "2rem",
              }}
            >
              👤
            </div>
            <h2 style={{ color: "#6c5ce7", margin: "0.5rem 0" }}>{nickname}</h2>
            <p style={{ color: "#666", margin: 0 }}>활발한 그림책 작가</p>
          </div>
        </div>

        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 프로필 기능 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>프로필 이미지 업로드</li>
            <li>자기소개 편집</li>
            <li>작품 갤러리</li>
            <li>활동 통계</li>
            <li>배지 시스템</li>
            <li>친구 관계 설정</li>
          </ul>
        </div>

        <div
          style={{
            marginTop: "1rem",
            padding: "1rem",
            backgroundColor: "#fff0f8",
            borderRadius: "8px",
          }}
        >
          <p style={{ margin: 0, color: "#d63384" }}>
            ✨ {nickname}님의 창작 여정을 함께 응원해요!
          </p>
        </div>
      </div>
    </CommunityLayout>
  );
};

export default UserProfilePage;
