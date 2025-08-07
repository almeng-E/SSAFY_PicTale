import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { Subtitle1, TitleL } from "../../components/atoms/Typography";
import TextButton from "../../components/atoms/TextButton";
import styles from "../../styles/WelcomePage.module.css";

const nickName = "OOO"

const OnboardingCompletePage: React.FC = () => {
  return (
    <OnboardingLayout>
      <div
        className={styles.container}
      >
        <div className={styles.overlay} />
        <div className={styles.content}>
          <TitleL className={styles.title}>PicTale</TitleL>
          <Subtitle1 className={styles.subtitle}>
            { nickName } 이야기 친구, 환영해요! <br />
            그림책 세상으로 들어가볼까요?
          </Subtitle1>
          <TextButton
          label="OK!"
          type="link"
          to="/"
          className={styles.btnGo} />
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default OnboardingCompletePage;
