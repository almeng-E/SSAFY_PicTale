import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { Caption, TitleS } from "../../components/atoms/Typography";
import styles from "../../styles/SignupPage.module.css";
import { NameInput, NicknameInput, BirthdateSelect } from "../../components/atoms/Input";
import RoundedPurpleButton from "../../components/atoms/RoundedPurpleButton";
import TextButton from "../../components/atoms/TextButton";

const RegisterPage: React.FC = () => {
  return (
    <OnboardingLayout
      pageTitle={<TitleS className={styles.pageTitle}>작가등록</TitleS>}>
      <div className={styles.container}>
        <div className={styles.overlay} />
        <div className={styles.content}>

          {/* 이메일과 중복확인 버튼을 가로로 배치 */}
          <div className={styles.horizontalSection} style={{ alignItems: "center", display: "flex" }}>
            <Caption>이름</Caption>
            <NameInput style={{width: "153px"}}/>
          </div>
          
          
          {/* 비밀번호 입력 */}
          <div className={styles.horizontalSection} style={{ alignItems: "center", display: "flex" }}>
            <Caption>생년월일</Caption>
            <BirthdateSelect />
          </div>
          
          {/* 비밀번호 확인 입력 */}
          <div className={styles.horizontalSection} style={{ alignItems: "center", display: "flex" }}>
          <Caption>별명</Caption>
          <NicknameInput style={{width: "153px"}}/>
          <Caption>이야기 친구</Caption>
          <RoundedPurpleButton
                label="중복 확인"
                type="button"
                className={styles.duplicateCheckButton}
          />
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

export default RegisterPage;
