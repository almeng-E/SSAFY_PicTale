import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { Caption, TitleS } from "../../components/atoms/Typography";
import styles from "../../styles/SignupPage.module.css";
import {
  FindPasswordEmailInput,
  AuthCodeIn,
} from "../../components/atoms/Input";
import RoundedPurpleButton from "../../components/atoms/RoundedPurpleButton";
// import ToLoginButton from "../../components/atoms/ToLoginButton";
// import { useFindPassword } from "../../hooks/useFindPassword";

const FindPasswordPage: React.FC = () => {
  const {
    email,
    setEmail,
    token,
    setToken,
    loading,
    error,
    success,
    sendAuthCode,
    checkAuthCode,
    authCodeSent,
    authSuccess,
    authError,
    authLoading,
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
                <Caption
                  className={styles.SignupEmailInput}
                  style={{ fontSize: "20px" }}
                >
                  이메일
                </Caption>
              </div>
              <div className={styles.cellLarge}>
                <FindPasswordEmailInput
                  style={{ width: "100%" }}
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setEmail(e.target.value)
                  }
                />
              </div>
              <div className={styles.cellSmall}>
                <RoundedPurpleButton
                  style={{ fontFamily: "Cafe24 Ssurround" }}
                  label="전송"
                  type="button"
                  className={styles.duplicateCheckButton}
                  onClick={sendAuthCode}
                  disabled={loading || !email}
                />
              </div>
            </div>
            <div style={{ visibility: loading ? "visible" : "hidden" }}>
              {loading && (
                <div className={styles.loadingOverlay}>전송 중...</div>
              )}
            </div>
            <div
              style={{ visibility: error || success ? "visible" : "hidden" }}
            >
              {!loading && error && (
                <div className={styles.duplicateText}>{error}</div>
              )}
              {authCodeSent && (
                <div className={styles.duplicateText}>
                  인증 코드가 전송되었습니다.
                </div>
              )}
            </div>

            {/* 인증 코드 입력 & 검증 */}
            <div className={styles.row} style={{ marginTop: "16px" }}>
              <div className={styles.cellSmall}>
                <Caption
                  className={styles.SignupEmailInput}
                  style={{ fontSize: "20px" }}
                >
                  인증번호
                </Caption>
              </div>
              <div className={styles.cellLarge}>
                <AuthCodeIn
                  style={{ width: "100%" }}
                  value={token}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setToken(e.target.value)
                  }
                />
              </div>
              <div className={styles.cellSmall}>
                <RoundedPurpleButton
                  label="인증 확인"
                  type="button"
                  className={styles.duplicateCheckButton}
                  onClick={checkAuthCode}
                  disabled={loading || !token}
                />
              </div>
            </div>
            <div style={{ visibility: authLoading ? "visible" : "hidden" }}>
              {authLoading && (
                <div className={styles.loadingOverlay}>전송 중...</div>
              )}
            </div>
            <div
              style={{ visibility: error || success ? "visible" : "hidden" }}
            >
              {!authLoading && authError && (
                <div className={styles.duplicateText}>{error}</div>
              )}
              {!authLoading && authSuccess && (
                <div className={styles.duplicateText}>
                  비밀번호가 이메일로 발송되었습니다.
                </div>
              )}
            </div>
          </div>

          {/* 완료 버튼 */}
          <ToLoginButton
            label="로그인 페이지로"
            type="submit"
            onClick={() => (window.location.href = "/onboarding/login")}
            className={styles.nextButton}
            disabled={!success} // 인증 완료 전에는 클릭 못하게
          />
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default FindPasswordPage;
