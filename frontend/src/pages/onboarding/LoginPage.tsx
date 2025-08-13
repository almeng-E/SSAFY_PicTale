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

// Vite 프록시 사용: .env.local -> VITE_API_BASE_URL=/api/v1
const API_BASE =
  ((import.meta as any).env?.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "") || "";

const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const id = email.trim();
    if (!id || !password) {
      setError("이메일과 비밀번호를 입력해주세요.");
      return;
    }

    setLoading(true);
    try {
      // 디버깅: 무엇을 보내는지 확인
      console.log("[login] API_BASE =", API_BASE);
      console.log("[login] payload =", { email: id, passwordLen: password.length });

      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        // ✅ Postman과 최대한 동일하게
        headers: {
          "Content-Type": "application/json",
          accept: "*/*",
        },
        body: JSON.stringify({ email: id, password }), // ✅ 서버 스펙: { email, password }
      });

      // 응답 파싱
      let data: any = null;
      let rawText = "";
      try {
        data = await res.json();
      } catch {
        try {
          rawText = await res.text();
        } catch {}
      }

      if (!res.ok) {
        console.warn("[login] failed:", { status: res.status, data, rawText });
        const msg =
          (data && (data.message || data.error || data.detail)) ||
          rawText ||
          (res.status === 401 || res.status === 403
            ? "이메일 또는 비밀번호를 확인해주세요."
            : `로그인 실패 (${res.status})`);
        throw new Error(msg);
      }

      console.log("[login] success:", {
        hasAccessToken: !!data?.accessToken,
        hasRefreshToken: !!data?.refreshToken,
      });

      if (data?.accessToken) localStorage.setItem("accessToken", data.accessToken);
      if (data?.refreshToken) localStorage.setItem("refreshToken", data.refreshToken);

      navigate("/my/room", { replace: true });
    } catch (err: any) {
      setError(err?.message ?? "로그인 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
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

            {error && (
              <div role="alert" style={{ color: "red", marginTop: 8, whiteSpace: "pre-line" }}>
                {error}
              </div>
            )}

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
