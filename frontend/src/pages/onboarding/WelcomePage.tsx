import React from "react";
import { useNavigate } from "react-router-dom";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { Subtitle1, TitleL } from "../../components/atoms/Typography";
import TextButton from "../../components/atoms/TextButton";
import styles from "../../styles/WelcomePage.module.css";

const WelcomePage: React.FC = () => {
  const navigate = useNavigate();

  const handleStartClick = async () => {
    try {
      // 전체화면 요청
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
      // 짧은 딜레이 후 페이지 이동 (전체화면 전환이 완료된 후)
      setTimeout(() => {
        navigate("/onboarding/login");
      }, 300);
    } catch (error) {
      // 전체화면 전환이 실패해도 페이지는 이동
      navigate("/onboarding/login");
    }
  };

  return (
    <OnboardingLayout>
      <div className={styles.container}>
        <div className={styles.overlay} />
        <div className={styles.content}>
          <TitleL className={styles.title}>PicTale</TitleL>
          <Subtitle1 className={styles.subtitle}>
            내 마음대로 그리는 그림책 세상
          </Subtitle1>
          <TextButton
            label="출발!"
            type="button"
            onClick={handleStartClick}
            className={styles.btnGo} 
          />
        </div>
      </div>
    </OnboardingLayout>  
  );
};

export default WelcomePage;