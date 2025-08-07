import React from "react";
import ParentModeLayout from "../../components/layouts/ParentModeLayout";
import { H1Modal, Subtitle2 } from "../../components/atoms/Typography";
import TextButton from "../../components/atoms/TextButton";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

const N = 0; // Replace with actual number of books and words

const DeleteAccount: React.FC = () => {
  // const navigate = useNavigate();

  // const handleDeleteAccount = async () => {
  //   try {
  //     // API 호출로 회원 탈퇴 처리
  //     await axios.delete('/api/user/delete'); // 실제 API 엔드포인트로 변경 필요
  //     navigate('/onboarding/welcome'); // 탈퇴 후 홈으로 리다이렉트
  //   } catch (error) {
  //     console.error("회원 탈퇴 실패:", error);
  //   }
  // };

  return (
    <ParentModeLayout pageTitle="회원 탈퇴">
      <Subtitle2>정말 탈퇴할건가요?</Subtitle2>
      <H1Modal>{N}개의 그림책과 {N}개의 단어그림이 사라집니다<br />탈퇴 후에는 복구할 수 없습니다.</H1Modal>
      <div class name="button-container" style={{ alignItems: "center", display: "flex" }}>
        <TextButton 
          label="네!"
          type="button"
          // onClick={handleDeleteAccount}
        />
        <TextButton
          label="아니요"
          type="link"
          to="/parent-mode"
        />
      </div>
    </ParentModeLayout>
  );
};

export default DeleteAccount;
