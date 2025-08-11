import React, { useState } from "react";
import ParentModeLayout from "../../components/layouts/ParentModeLayout";
import { Caption, TitleS } from "../../components/atoms/Typography";
import styles from "../../styles/SignupPage.module.css";
import { SignupEmailInput, SignupPasswordInput, PasswordConfirmInput } from "../../components/atoms/Input";
import RoundedPurpleButton from "../../components/atoms/RoundedPurpleButton";
import TextButton from "../../components/atoms/TextButton";

const SetPasswordPage: React.FC = () => {
  return (
    <ParentModeLayout pageTitle="비밀번호 재설정">
      <div className={styles.container}>
        <div className={styles.overlay} />
        <div className={styles.content}>
          <TitleS className={styles.title}>비밀번호 재설정</TitleS>

          {/* 이메일과 중복확인 버튼을 가로로 배치 */}
          <div className={styles.horizontalSection} style={{ alignItems: "center", display: "flex" }}>
            <Caption className={styles.SignupEmailInput}>이메일</Caption>
            <SignupEmailInput style={{width: "349px"}} />
            <RoundedPurpleButton
                label="이메일 인증"
                type="button"
                className={styles.duplicateCheckButton}
              />
          </div>
          
          
          {/* 비밀번호 입력 */}
          <div className={styles.horizontalSection} style={{ alignItems: "center", display: "flex" }}>
            <Caption className={styles.SignupPasswordInput}>새로운<br />비밀번호</Caption>
            <SignupPasswordInput />
          </div>
          
          {/* 비밀번호 확인 입력 */}
            <div className={styles.horizontalSection} style={{ alignItems: "center", display: "flex" }}>
            <Caption className={styles.PasswordConfirmInput}>비밀번호<br />확인</Caption>
            <div className={styles.passwordConfirmInputGroup}>
              <PasswordConfirmInput />
            </div>
            </div>

          <TextButton
            label="완료"
            type="submit"
            onClick={() => window.location.href = '/parent-mode'}
            // className={styles.nextButton}
          />
        </div>
      </div>
    </ParentModeLayout>
  );
};

export default SetPasswordPage;
