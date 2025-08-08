import React, { useState } from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { Caption, TitleS } from "../../components/atoms/Typography";
import styles from "../../styles/SignupPage.module.css";
import {
  SignupEmailInput,
  SignupPasswordInput,
  PasswordConfirmInput,
} from "../../components/atoms/Input";
import RoundedPurpleButton from "../../components/atoms/RoundedPurpleButton";
import NextButton from "../../assets/icons/Btn_NextStep.svg";

const SignupPage: React.FC = () => {
  return (
    <OnboardingLayout>
      <div className={styles.container}>
        <div className={styles.overlay} />
        <div className={styles.content}>
          <TitleS className={styles.title}>회원가입</TitleS>

          {/* 이메일과 중복확인 버튼을 가로로 배치 */}
          <div
            className={styles.horizontalSection}
            style={{ alignItems: "center", display: "flex" }}
          >
            <Caption className={styles.SignupEmailInput}>이메일</Caption>
            <SignupEmailInput style={{ width: "349px" }} />
            <RoundedPurpleButton
              label="중복 확인"
              type="button"
              className={styles.duplicateCheckButton}
            />
          </div>

          {/* 비밀번호 입력 */}
          <div
            className={styles.horizontalSection}
            style={{ alignItems: "center", display: "flex" }}
          >
            <Caption className={styles.SignupPasswordInput}>비밀번호</Caption>
            <SignupPasswordInput />
          </div>

          {/* 비밀번호 확인 입력 */}
          <div
            className={styles.horizontalSection}
            style={{ alignItems: "center", display: "flex" }}
          >
            <Caption className={styles.PasswordConfirmInput}>
              비밀번호
              <br />
              확인
            </Caption>
            <div className={styles.passwordConfirmInputGroup}>
              <PasswordConfirmInput />
            </div>
          </div>

          <button
            type="submit"
            onClick={() => (window.location.href = "/onboarding/register")}
            className={styles.nextButton}
          >
            <img
              src={NextButton}
              alt="다음"
              style={{ width: 91, height: 84 }}
            />
          </button>
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default SignupPage;
