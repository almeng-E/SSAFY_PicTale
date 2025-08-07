import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { Subtitle1, TitleL } from "../../components/atoms/Typography";
import TextButton from "../../components/atoms/TextButton";
import styles from "../../styles/WelcomePage.module.css";

const WelcomePage: React.FC = () => {
  return (
    <OnboardingLayout>
      <div
        className={styles.container}
      >
        <div className={styles.overlay} />
        <div className={styles.content}>
          <TitleL className={styles.title}>PicTale</TitleL>
          <Subtitle1 className={styles.subtitle}>
            내 마음대로 그리는 그림책 세상
          </Subtitle1>
          <TextButton
          label="출발!"
          type="link"
          to="/onboarding/login"
          className={styles.btnGo} />
        </div>
      </div>
    </OnboardingLayout>  
  );
};

export default WelcomePage;