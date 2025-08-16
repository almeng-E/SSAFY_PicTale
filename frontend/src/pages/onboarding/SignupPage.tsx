// src/pages/onboarding/SignupPage.tsx
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { Caption, TitleS } from "../../components/atoms/Typography";
import styles from "../../styles/SignupPage.module.css";
import {
  SignupEmailInput,
  SignupPasswordInput,
} from "../../components/atoms/Input";
import RoundedPurpleButton from "../../components/atoms/RoundedPurpleButton";
import NextButton from "../../assets/icons/Btn_NextStep.svg";
import { useRegist } from "../../contexts/RegistContext";
import { useEmailVerification } from "../../contexts/EmailVerificationContext";
import { useOAuthLoginRegister } from "../../hooks/useOAuth";
import type { OauthResponse } from "../../hooks/useOAuth";

const SignupPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { registerData, setRegisterData } = useRegist();
  const {
    email,
    setEmail,
    isDuplicate,
    duplicateLoading,
    duplicateError,
    checkDuplicate,
    verifyLoading,
    verifyError,
    verifySuccess,
    verifyCode,
  } = useEmailVerification();

  const { oauthRegister } = useOAuthLoginRegister();

  const [token, setToken] = useState<string>("");
  const [passwordConfirm, setPasswordConfirm] = useState<string>("");
  const [oauthProcessing, setOauthProcessing] = useState(false);

  // OAuth 정보 받아오기
  const state = location.state as Partial<{
    email: string;
    kakaoId?: string;
    googleId?: string;
    oauthProvider?: "kakao" | "google";
  }> | null;

  useEffect(() => {
    if (!state || !state.oauthProvider) return;

    const autoRegister = async () => {
      setOauthProcessing(true);
      try {
        const res: OauthResponse = await oauthRegister({
          email: state.email!,
          password: registerData.password || "OAuthTempPass!123", // OAuth는 임시 비밀번호 사용 가능
          userName: registerData.userName || "OAuthUser",
          nickname: registerData.nickname || "OAuthUser",
          birthday: registerData.birthday || new Date().toISOString(),
          kakaoId: state.kakaoId,
          googleId: state.googleId,
          oauthProvider: state.oauthProvider,
        });
        // 성공하면 토큰 저장 후 메인 페이지 이동
        localStorage.setItem("accessToken", res.accessToken);
        localStorage.setItem("refreshToken", res.refreshToken);
        navigate("/my/room", { replace: true });
      } catch (err: any) {
        console.error("OAuth 회원가입 실패:", err);
        alert("OAuth 회원가입에 실패했습니다.");
      } finally {
        setOauthProcessing(false);
      }
    };

    autoRegister();
  }, [state, oauthRegister, registerData, navigate]);

  // 이메일 입력 핸들러
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setEmail(v);
    setRegisterData((prev) => ({ ...prev, email: v }));
  };

  // 인증코드 입력
  const handleTokenChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setToken(e.target.value);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setRegisterData((prev) => ({ ...prev, password: v }));
  };

  const handleNext = () => {
    if (!registerData.email) return alert("이메일을 입력하세요.");
    if (!registerData.password) return alert("비밀번호를 입력하세요.");
    if (verifySuccess !== true) return alert("이메일 인증을 완료해주세요.");

    navigate("/onboarding/register");
  };

  return (
    <OnboardingLayout>
      <div className={styles.container}>
        <div className={styles.overlay} />
        <div className={styles.content}>
          {(duplicateLoading || verifyLoading || oauthProcessing) && (
            <div className={styles.loadingOverlay} style={{ position: "absolute", inset: 0, zIndex: 30 }}>
              <div>전송 중...</div>
            </div>
          )}

          <TitleS className={styles.title}>회원가입</TitleS>
          <div className={styles.rowContainer}>
            {/* 이메일 입력 + 중복 확인 */}
            <div className={styles.row}>
              <div className={styles.cellSmall}>
                <Caption className={styles.SignupEmailInput} style={{ fontSize: "20px" }}>
                  이메일
                </Caption>
              </div>
              <div className={styles.cellLarge}>
                <SignupEmailInput value={registerData.email ?? ""} onChange={handleEmailChange} />
              </div>
              <div className={styles.cellSmall}>
                <RoundedPurpleButton
                  label={duplicateLoading ? "확인중..." : "중복 확인"}
                  type="button"
                  onClick={checkDuplicate}
                  disabled={duplicateLoading || !registerData.email}
                />
              </div>
            </div>

            {/* 인증 코드 */}
            <div className={styles.row} style={{ marginTop: 12 }}>
              <div className={styles.cellSmall}>
                <Caption className={styles.SignupEmailInput} style={{ fontSize: "20px" }}>
                  인증코드
                </Caption>
              </div>
              <div className={styles.cellLarge}>
                <SignupEmailInput value={token} onChange={handleTokenChange} />
              </div>
              <div className={styles.cellSmall}>
                <RoundedPurpleButton
                  label={verifyLoading ? "확인중..." : "인증 확인"}
                  type="button"
                  onClick={() => verifyCode(token)}
                  disabled={verifyLoading || !token}
                />
              </div>
            </div>

            {/* 비밀번호 */}
            <div className={styles.row} style={{ marginTop: 12 }}>
              <div className={styles.cellSmall}>
                <Caption className={styles.PasswordConfirmInput} style={{ fontSize: "20px" }}>비밀번호</Caption>
              </div>
              <div className={styles.cellLarge} style={{ flex: 4 }}>
                <SignupPasswordInput value={registerData.password ?? ""} onChange={handlePasswordChange} />
              </div>
            </div>

            {/* 비밀번호 확인 */}
            <div className={styles.row} style={{ marginTop: 12 }}>
              <div className={styles.cellSmall}>
                <Caption className={styles.PasswordConfirmInput} style={{ fontSize: "20px" }}>
                  비밀번호<br />확인
                </Caption>
              </div>
              <div className={styles.cellLarge} style={{ flex: 4 }}>
                <SignupPasswordInput value={passwordConfirm} onChange={(e: any) => setPasswordConfirm(e.target.value)} />
              </div>
            </div>
          </div>

          <Link to="/onboarding/register" className={styles.nextButton}>
            <img src={NextButton} alt="다음" style={{ width: 91, height: 84 }} />
          </Link>
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default SignupPage;
