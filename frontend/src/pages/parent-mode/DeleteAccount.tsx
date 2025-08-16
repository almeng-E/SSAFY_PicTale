import React, { useEffect, useState } from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { H1Modal, Subtitle2 } from "../../components/atoms/Typography";
import TextButton from "../../components/atoms/TextButton";
import { UserService } from "../../services/user.service";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

const N = 0; // 기본값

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

  const [taleCount, setTaleCount] = useState<number>(N);
  const [followerCount, setFollowerCount] = useState<number>(N);

  useEffect(() => {
    (async () => {
      try {
        const me = await UserService.getMyProfile();
        setTaleCount(me.taleCount ?? N);
        setFollowerCount(me.followerCount ?? N);
      } catch {
        setTaleCount(N);
        setFollowerCount(N);
      }
    })();
  }, []);

  const handleCancel = () => {
    try {
      localStorage.removeItem("pictale_temp_selection");
      localStorage.removeItem("pictale_temp_book");
      localStorage.removeItem("pictale_temp_book_state");
    } catch {
      // no-op
    }
    window.location.replace("/parent-mode");
  };

  const handleConfirm = async () => {
    try {
      await UserService.deleteUser();
    } catch {
      // 무시: 백엔드에서 이미 처리되었을 수 있음
    } finally {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      try {
        localStorage.removeItem("pictale_temp_selection");
        localStorage.removeItem("pictale_temp_book");
        localStorage.removeItem("pictale_temp_book_state");
      } catch {
        // no-op
      }
      window.location.replace("/parent-mode/goodbye?type=delete");
    }
  };

  return (
    <OnboardingLayout hideSideSlots>
      {/* 반투명 검정색 오버레이 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.4)", // 40% 투명도의 검정색
          zIndex: 1,
        }}
      />

      {/* 메인 콘텐츠 - 오버레이 위에 표시 */}
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div
          className="text-center"
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "4rem",
            marginTop: "2rem",
          }}
        >
          <Subtitle2 style={{ color: "white" }}>정말 탈퇴하시나요?</Subtitle2>
          <H1Modal style={{ color: "white" }}>
            우리의 추억이 담긴 <br />"{taleCount}"개의 그림책이 사라지고 <br />"
            {followerCount}"명의 친구들이 그리워할거에요. <br />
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
          <TextButton label="네" type="button" onClick={handleConfirm} />
          <TextButton label="아니요!" type="button" onClick={handleCancel} />
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default DeleteAccount;
