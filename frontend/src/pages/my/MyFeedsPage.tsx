import React from "react";
import FeedsLayout from "../../components/layouts/MyFeedsLayout";

const MyFeedsPage: React.FC = () => {
  return (
    <FeedsLayout>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>내 그림책 피드</h1>
        <p>여기에 그림책 피드 내용이 들어갑니다.</p>
      </div>
    </FeedsLayout>
  );
};

export default MyFeedsPage;
