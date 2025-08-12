import React from "react";
import CommunityLayout from "../../components/layouts/CommunityLayout";

interface UserFeedsPageProps {
  nickname?: string; // 특정 유저의 닉네임
}

const UserFeedsPage: React.FC<UserFeedsPageProps> = ({
  nickname = "사용자", // 기본값
}) => {
  return (
    <CommunityLayout pageTitle={`${nickname}의 피드`}>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>{nickname}의 피드</h1>
        <p>{nickname}님의 활동과 작품을 확인해보세요!</p>

        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          <p>TODO: 유저 피드 기능 구현</p>
          <ul
            style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}
          >
            <li>{nickname}님의 활동 타임라인</li>
            <li>작품별 상세 보기</li>
            <li>좋아요 및 댓글 기록</li>
            <li>팔로우/언팔로우</li>
            <li>개인 메시지 보내기</li>
            <li>작품 공유하기</li>
          </ul>
        </div>
      </div>
    </CommunityLayout>
  );
};

export default UserFeedsPage;
