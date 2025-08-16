// src/pages/onboarding/LoginPage.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { LoginIdInput, LoginPasswordInput } from "../../components/atoms/Input";
import { TitleM } from "../../components/atoms/Typography";
import LoginButton from "../../components/atoms/LoginButton";
import Google from "../../assets/icons/Btn_Google.svg";
import Kakao from "../../assets/icons/Btn_Kakao.svg";

import styles from "../../styles/LoginPage.module.css";
import { useLogin } from "../../hooks/useLogin";

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { mutate, loading, error } = useLogin(); // ✅ useLogin 훅 사용

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password) return;

    try {
      await mutate({ email: email.trim(), password }); // ✅ 로그인 API + Context 업데이트
      navigate("/my/room", { replace: true }); // 로그인 성공 시 이동
    } catch (err) {
      console.error(err);
      // mutate 내부에서 error 상태 업데이트됨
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
            />
            <LoginPasswordInput
              id="login-password"
              name="password"
              label="비밀번호"
              value={password}
              onChange={(e: any) => setPassword(e.target.value)}
              placeholder="비밀번호"
              autoComplete="current-password"
            />

            <div className={styles.socialAndPassword}>
              <div className={styles.socialLogin}>
                <span className={styles.socialLoginLabel}>소셜 로그인</span>
                <div className={styles.socialButtons}>
                  <button className={styles.socialButton} type="button">
                    <img src={Google} alt="구글" className={styles.socialIcon} />
                  </button>
                  <button className={styles.socialButton} type="button">
                    <img src={Kakao} alt="카카오" className={styles.socialIcon} />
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
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center"  }}>
              {error && (
                <div role="alert" style={{ color: "red", marginTop: 8, whiteSpace: "pre-line" }}>
                  {error}
                </div>
              )}
            </div>
            <div className={styles.skipLogin}>
              <a href="/" className={styles.skipLoginLink}>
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
