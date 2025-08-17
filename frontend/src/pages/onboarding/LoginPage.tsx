// src/pages/onboarding/LoginPage.tsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { LoginIdInput, LoginPasswordInput } from "../../components/atoms/Input";
import { TitleM } from "../../components/atoms/Typography";
import LoginButton from "../../components/atoms/LoginButton";
import Google from "../../assets/icons/Btn_Google.svg";
import Kakao from "../../assets/icons/Btn_Kakao.svg";

import styles from "../../styles/LoginPage.module.css";
import { useLogin } from "../../hooks/useLogin";
import { useOAuthLoginRegister } from "../../hooks/useOAuth";
import type { OauthResponse } from "../../hooks/useOAuth";
import { openOAuthPopup } from "./OpenOAuthPopup";

const LoginPage: React.FC = () => {
  const { oauthLogin, oauthRegister, oauthLoginLoading, oauthLoginError } =
    useOAuthLoginRegister();
  const [oauthCode, setOauthCode] = useState<string | null>(null);
  const [oauthProvider, setOauthProvider] = useState<string | null>(null);

  const KAKAO_CLIENT_ID = import.meta.env.VITE_KAKAO_CLIENT_ID;
  const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const KAKAO_REDIRECT_URI = import.meta.env.VITE_KAKAO_REDIRECT_URI;
  const GOOGLE_REDIRECT_URI = import.meta.env.VITE_GOOGLE_REDIRECT_URI;
  const scope = encodeURIComponent("profile email");

  const handleKakaoLogin = () => {
    const kakaoAuthUrl = `https://kauth.kakao.com/oauth/authorize?client_id=${KAKAO_CLIENT_ID}&redirect_uri=${KAKAO_REDIRECT_URI}&response_type=code&popup_oauth=Kakao`;
    const popup = openOAuthPopup(kakaoAuthUrl, "KakaoLogin");
  };

  const handleGoogleLogin = () => {
    const scope = encodeURIComponent("profile email");
    const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${GOOGLE_CLIENT_ID}&redirect_uri=${GOOGLE_REDIRECT_URI}&response_type=code&scope=${scope}&popup_oauth=Google`;
    const popup = openOAuthPopup(googleAuthUrl, "GoogleLogin");
    // no-op
  };

  const handleMessage = async (e: MessageEvent) => {
    if (e.origin !== window.location.origin) return;
    const { code, provider } = e.data;
    // no-op

    if (code && provider) {
      setOauthCode(code);
      setOauthProvider(provider);
      // no-op

      try {
        const res: OauthResponse = await oauthLogin(provider, code);
        // no-op

        if (res.regist) {
          // 이미 회원가입 된 유저 → 로그인 처리
          // 예: 토큰 저장 후 메인 페이지 이동
          localStorage.setItem("accessToken", res.accessToken);
          localStorage.setItem("refreshToken", res.refreshToken);
          navigate("/onboarding/complete", { replace: true });
        } else {
          // 회원가입 필요 → 회원가입 페이지 이동
          // res.email, res.kakaoId, res.googleId, res.oauthProvider 등 넘기기
          navigate("/onboarding/register", {
            state: {
              email: res.email,
              kakaoId: res.kakaoId,
              googleId: res.googleId,
              oauthProvider: res.oauthProvider,
            },
          });
        }
      } catch (err: any) {
        console.error("OAuth 로그인 실패:", err);
        // 필요하면 화면에 에러 표시
      }
    }
  };
  useEffect(() => {
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  });

  // ========================================================================================

  const navigate = useNavigate();
  const { mutate, loading, error } = useLogin(); // ✅ useLogin 훅 사용

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    let hasError = false;
    if (!email.trim()) {
      setEmailError("이메일을 입력해주세요.");
      hasError = true;
    } else {
      setEmailError(null);
    }

    if (!password) {
      setPasswordError("비밀번호를 입력해주세요.");
      hasError = true;
    } else {
      setPasswordError(null);
    }

    if (hasError) return;

    try {
      await mutate({ email: email.trim(), password });
      navigate("/onboarding/complete", { replace: true });
    } catch (err: any) {
      // no-op
      // 서버에서 반환한 에러 메시지를 화면에 표시
      if (err.response?.data?.message) {
        setErrorMessage(err.response.data.message);
      } else {
        setErrorMessage("이메일 또는 비밀번호가 틀렸습니다.");
      }
    }
  };
  return (
    <OnboardingLayout>
      <div className={styles.container}>
        <div className={styles.overlay} />
        <div className={styles.content}>
          <TitleM className={styles.title}>PicTale</TitleM>

          <form className={styles.form} onSubmit={onSubmit} noValidate>
            <LoginIdInput
              id="login-email"
              name="email"
              label="이메일"
              value={email}
              onChange={(e: any) => setEmail(e.target.value)}
              placeholder="이메일"
              autoComplete="email"
              error={emailError} // <- error prop 추가
            />
            <LoginPasswordInput
              id="login-password"
              name="password"
              label="비밀번호"
              value={password}
              onChange={(e: any) => setPassword(e.target.value)}
              placeholder="비밀번호"
              autoComplete="current-password"
              error={passwordError} // <- error prop 추가
            />

            <div className={styles.socialAndPassword}>
              <div className={styles.socialLogin}>
                <span className={styles.socialLoginLabel}>소셜 로그인</span>
                <div className={styles.socialButtons}>
                  <button
                    className={styles.socialButton}
                    type="button"
                    onClick={handleGoogleLogin}
                  >
                    <img
                      src={Google}
                      alt="구글"
                      className={styles.socialIcon}
                    />
                  </button>
                  <button
                    className={styles.socialButton}
                    type="button"
                    onClick={handleKakaoLogin}
                  >
                    <img
                      src={Kakao}
                      alt="카카오"
                      className={styles.socialIcon}
                    />
                  </button>
                </div>
              </div>

              <div className={styles.forgotPassword}>
                <a href="/onboarding/find-password">비밀번호를 잊으셨나요?</a>
              </div>
            </div>

            <LoginButton
              label={loading ? "로그인 중..." : "로그인"}
              type="submit"
              buttonType="filled"
              className={styles.loginButton}
              disabled={loading}
            />

            <LoginButton
              label="회원가입"
              to="/onboarding/signup"
              buttonType="outlined"
              className={styles.signupButton}
            />
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              {!emailError && !passwordError && errorMessage && (
                <div role="alert" style={{ color: "red", marginTop: 8 }}>
                  {errorMessage}
                </div>
              )}
            </div>
            <div className={styles.skipLogin}>
              <a href="/my/room" className={styles.skipLoginLink}>
                로그인 없이 이용할게요
              </a>
            </div>
          </form>
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default LoginPage;
