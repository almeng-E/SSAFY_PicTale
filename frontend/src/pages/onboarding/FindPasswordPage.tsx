import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { Caption, TitleS } from "../../components/atoms/Typography";
import styles from "../../styles/SignupPage.module.css";
import { FindPasswordEmailInput, AuthCodeInput } from "../../components/atoms/Input";
import RoundedPurpleButton from "../../components/atoms/RoundedPurpleButton";
import TextButton from "../../components/atoms/TextButton";

const FindPasswordPage: React.FC = () => {
  return (
    <OnboardingLayout>
      <div className={styles.container}>
        <div className={styles.overlay} />
        <div className={styles.content}>
          <TitleS className={styles.pageTitle}>비밀번호 찾기</TitleS>
          <div className={styles.rowContainer}>
            <div className={styles.row}>
                <div className={styles.cellSmall}>
                      <Caption className={styles.SignupEmailInput}
                      style={{ fontSize: '20px' }}
                      >이메일</Caption>
                </div>
                <div className={styles.cellLarge}>
                      <FindPasswordEmailInput style={{width: "100%"}} />
                </div>
                <div className={styles.cellSmall}>
                      <RoundedPurpleButton
                        label="전송"
                        type="button"
                        className={styles.duplicateCheckButton}
                      />
              </div>

            </div>
            <div className={styles.duplicateText}>
              등록되지 않은 이메일입니다.
            </div>
            <div className={styles.row}>
                <div className={styles.cellSmall}>
                      <Caption className={styles.SignupEmailInput}
                      style={{ fontSize: '20px' }}
                      >인증번호</Caption>
                </div>
                <div className={styles.cellLarge}>
                      <FindPasswordEmailInput style={{width: "100%"}} />
                </div>
                <div className={styles.cellSmall}>
                      <RoundedPurpleButton
                        label="인증 확인"
                        type="button"
                        className={styles.duplicateCheckButton}
                      />
              </div>

            </div>
            <div className={styles.duplicateText}>
              올바른 형식이 아닙니다.
            </div>
          </div>
          {/* <div className={styles.horizontalSection} style={{ alignItems: "center", display: "flex" }}>
            <Caption className={styles.SignupEmailInput}>이메일</Caption>
            <FindPasswordEmailInput style={{width: "349px"}} />
            <RoundedPurpleButton
                label="전송"
                type="button"
                className={styles.duplicateCheckButton}
              />
          </div>
          
          
          <div className={styles.horizontalSection} style={{ alignItems: "center", display: "flex" }}>
            <Caption>인증번호</Caption>
            <AuthCodeInput />
          </div> */}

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
