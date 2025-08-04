import React from "react";
import CommunityLayout from "../../components/layouts/CommunityLayout";

const FeedsPage: React.FC = () => {
  return (
    <CommunityLayout pageTitle="이야기 놀이터">
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>이야기 놀이터</h1>
        <p>친구들의 최신 활동과 작품을 확인해보세요!</p>

        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 이야기 놀이터 기능 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>실시간 활동 피드</li>
            <li>좋아요 및 댓글</li>
            <li>피드 필터링</li>
            <li>알림 설정</li>
            <li>공유하기 기능</li>
            <li>트렌딩 작품</li>
          </ul>
        </div>
      </div>
    </CommunityLayout>
  );
};

export default FeedsPage;
