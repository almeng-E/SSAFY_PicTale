import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { H1Modal, Subtitle2 } from "../../components/atoms/Typography";
import TextButton from "../../components/atoms/TextButton";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

const N = 0; // 실제 데이터 수로 변경 필요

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
    <OnboardingLayout>
      {/* 반투명 검정색 오버레이 */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.4)', // 40% 투명도의 검정색
          zIndex: 1
        }}
      />
      
      {/* 메인 콘텐츠 - 오버레이 위에 표시 */}
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div 
          className="text-center" 
          style={{ 
            display: "flex", 
            flexDirection: "column", 
            alignItems: "center", 
            padding: "4rem", 
            marginTop: "2rem" 
          }}
        >
          <Subtitle2 style={{ color: 'white' }}>정말 탈퇴할건가요?</Subtitle2>
          <H1Modal style={{ color: 'white' }}>
            "{N}"개의 그림책과<br />
            "{N}"개의 단어그림이 사라집니다.<br />
            탈퇴 후에는 복구할 수 없습니다.
          </H1Modal>
        </div>
        <div 
          className="button-container"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "32px",
            marginTop: 20,
          }}
        >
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
      </div>
    </OnboardingLayout>
  );
};

export default DeleteAccount;