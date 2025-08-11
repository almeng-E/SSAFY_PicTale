import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { Caption, TitleS } from "../../components/atoms/Typography";
import styles from "../../styles/SignupPage.module.css";
import { FindPasswordEmailInput, AuthCodeInput } from "../../components/atoms/Input";
import RoundedPurpleButton from "../../components/atoms/RoundedPurpleButton";
import TextButton from "../../components/atoms/TextButton";

const FindPasswordPage: React.FC = () => {
  return (
    <OnboardingLayout
      pageTitle={<TitleS className={styles.pageTitle}>비밀번호 찾기</TitleS>}>
      <div className={styles.container}>
        <div className={styles.overlay} />
        <div className={styles.content}>

          {/* 이메일과 중복확인 버튼을 가로로 배치 */}
          <div className={styles.horizontalSection} style={{ alignItems: "center", display: "flex" }}>
            <Caption className={styles.SignupEmailInput}>이메일</Caption>
            <FindPasswordEmailInput style={{width: "349px"}} />
            <RoundedPurpleButton
                label="전송"
                type="button"
                className={styles.duplicateCheckButton}
              />
          </div>
          
          
          {/* 비밀번호 입력 */}
          <div className={styles.horizontalSection} style={{ alignItems: "center", display: "flex" }}>
            <Caption>인증번호</Caption>
            <AuthCodeInput />
          </div>

          <TextButton
            label="완료"
            type="submit"
            onClick={() => window.location.href = '/onboarding/complete'}
            className={styles.nextButton}
          />
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default FindPasswordPage;
