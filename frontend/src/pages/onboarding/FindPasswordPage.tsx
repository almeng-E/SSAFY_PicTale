import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { Caption, TitleS } from "../../components/atoms/Typography";
import styles from "../../styles/SignupPage.module.css";
import { FindPasswordEmailInput, AuthCodeIn } from "../../components/atoms/Input";
import RoundedPurpleButton from "../../components/atoms/RoundedPurpleButton";
import TextButton from "../../components/atoms/TextButton";
import { useFindPassword } from "../../hooks/useFindPassword";

const FindPasswordPage: React.FC = () => {
  const {
    email,
    setEmail,
    authCode,
    setAuthCode,
    loading,
    error,
    success,
    sendAuthCode,
    checkAuthCode,
  } = useFindPassword();

  return (
    <OnboardingLayout>
      <div className={styles.container}>
        <div className={styles.overlay} />
        <div className={styles.content}>
          <TitleS className={styles.pageTitle}>비밀번호 찾기</TitleS>
          
          {/* 이메일 입력 & 인증 코드 요청 */}
          <div className={styles.rowContainer}>
            <div className={styles.row}>
              <div className={styles.cellSmall}>
                <Caption className={styles.SignupEmailInput} style={{ fontSize: "20px" }}>
                  이메일
                </Caption>
              </div>
              <div className={styles.cellLarge}>
                <FindPasswordEmailInput
                  style={{ width: "100%" }}
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                />
              </div>
              <div className={styles.cellSmall}>
                <RoundedPurpleButton
                  label="전송"
                  type="button"
                  className={styles.duplicateCheckButton}
                  onClick={sendAuthCode}
                  disabled={loading || !email}
                />
              </div>
            </div>
            {error && <div className={styles.duplicateText}>{error}</div>}
            {success && !authCode && <div className={styles.duplicateText}>인증 코드가 전송되었습니다.</div>}

            {/* 인증 코드 입력 & 검증 */}
            <div className={styles.row} style={{ marginTop: "16px" }}>
              <div className={styles.cellSmall}>
                <Caption className={styles.SignupEmailInput} style={{ fontSize: "20px" }}>
                  인증번호
                </Caption>
              </div>
              <div className={styles.cellLarge}>
                <AuthCodeIn
                  style={{ width: "100%" }}
                  value={authCode}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAuthCode(e.target.value)}
                />
              </div>
              <div className={styles.cellSmall}>
                <RoundedPurpleButton
                  label="인증 확인"
                  type="button"
                  className={styles.duplicateCheckButton}
                  onClick={checkAuthCode}
                  disabled={loading || !authCode}
                />
              </div>
            </div>
            {success && authCode && <div className={styles.duplicateText}>인증이 완료되었습니다.</div>}
          </div>

          {/* 완료 버튼 */}
          <TextButton
            label="완료"
            type="submit"
            onClick={() => window.location.href = "/onboarding/complete"}
            className={styles.nextButton}
            disabled={!success} // 인증 완료 전에는 클릭 못하게
          />
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default FindPasswordPage;
