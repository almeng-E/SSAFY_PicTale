// src/pages/onboarding/RegisterPage.tsx
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { Caption, TitleS } from "../../components/atoms/Typography";
import styles from "../../styles/SignupPage.module.css";
import { NameInput, NicknameInput, BirthdateSelect } from "../../components/atoms/Input";
import RoundedPurpleButton from "../../components/atoms/RoundedPurpleButton";
import TextButton from "../../components/atoms/TextButton";
import { useCheckNickname } from "../../hooks/useCheckNickname";
import { useRegist } from "../../contexts/RegistContext";
import { useOAuthLoginRegister } from "../../hooks/useOAuth";
import { useNotification } from "../../contexts/NotificationProvider";

type OAuthState = {
  email?: string;
  kakaoId?: string;
  googleId?: string;
  oauthProvider?: "kakao" | "google";
} | null;

const RegisterPage: React.FC = () => {
  const { addNotification } = useNotification();
  const location = useLocation();
  const oauthState = (location.state as OAuthState) ?? null;

  const [name, setName] = useState<string>("");
  const [nickname, setNickname] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [month, setMonth] = useState<string>("");
  const [day, setDay] = useState<string>("");

  const { execute: checkNickname, loading, isDuplicate, error } = useCheckNickname();
  const { registerData, setRegisterData, register } = useRegist();
  const { oauthRegister } = useOAuthLoginRegister();

  useEffect(() => {
    if (!oauthState) return;
    setRegisterData(prev => ({
      ...prev,
      email: oauthState.email ?? prev.email,
      kakaoId: oauthState.kakaoId ?? prev.kakaoId,
      googleId: oauthState.googleId ?? prev.googleId,
      oauthProvider: oauthState.oauthProvider ?? prev.oauthProvider,
    }));
  }, [oauthState, setRegisterData]);

  const handleCheckNickname = async () => {
    if (!nickname.trim()) {
      addNotification("별명을 입력해주세요.");
      return;
    }
    try {
      await checkNickname(nickname);
    } catch (err) {
      console.error(err);
    }
  };

  const handleComplete = async () => {
    if (!name.trim()) {
      addNotification("이름을 입력해주세요.");
      return;
    }
    if (!nickname.trim()) {
      addNotification("별명을 입력해주세요.");
      return;
    }
    if (!year || !month || !day) {
      addNotification("생년월일을 모두 선택해주세요.");
      return;
    }
    if (!isDuplicate) {
      addNotification("이미 사용 중인 별명은 사용할 수 없습니다.");
      return;
    }

    const newRegisterData = {
      ...registerData,
      userName: name,
      nickname,
      birthday: `${year}-${month}-${day}`,
    };

    try {
      if (newRegisterData.oauthProvider === "kakao" || newRegisterData.oauthProvider === "google") {
        const loginRes = await oauthRegister(newRegisterData.oauthProvider as "kakao" | "google", newRegisterData);
        localStorage.setItem("accessToken", loginRes.accessToken);
        localStorage.setItem("refreshToken", loginRes.refreshToken);
        window.location.href = "/my/room";
      } else {
        const res = await register(newRegisterData);
        console.log("회원가입 성공:", res);
        localStorage.setItem("accessToken", res.accessToken);
        localStorage.setItem("refreshToken", res.refreshToken);
        window.location.href = "/onboarding/complete";
      }
    } catch (err: any) {
      console.error("회원가입 실패:", err);
      addNotification(err.message || "회원가입에 실패했습니다.");
    }
  };

  // ================= 메시지 컴포넌트 =================
  const Message: React.FC<{ message?: string; type?: "error" | "success" | "info" }> = ({ message, type = "error" }) => {
    if (!message) return null;

    let color = "red";
    if (type === "success") color = "green";
    else if (type === "info") color = "blue";

    return (
      <div
        style={{
          color,
          marginTop: -4,
          marginBottom: 20,
          fontSize: 14,
          textAlign: "center",
          width: "100%",
        }}
      >
        {message}
      </div>
    );
  };

  return (
    <OnboardingLayout>
      <div className={styles.container}>
        <div className={styles.overlay} />
        <div className={styles.content}>
          <TitleS className={styles.title}>작가 등록</TitleS>

          <div className={styles.rowContainer}>
            {/* 이름 */}
            <div className={styles.row} style={{ marginBottom: 25, marginTop: 25 }}>
              <div className={styles.cellSmall}>
                <Caption>이름</Caption>
              </div>
              <div>
                <NameInput value={name} onChange={(e) => setName(e.target.value)} style={{ width: "153px" }} />
              </div>
            </div>

            {/* 생년월일 */}
            <div className={styles.row} style={{ marginBottom: 25, marginTop: 25 }}>
              <div className={styles.cellSmall}>
                <Caption>생년월일</Caption>
              </div>
              <div>
                <BirthdateSelect
                  year={year}
                  month={month}
                  day={day}
                  onYearChange={setYear}
                  onMonthChange={setMonth}
                  onDayChange={setDay}
                />
              </div>
            </div>

            {/* 별명 */}
            <div className={styles.row} style={{ marginBottom: 25, marginTop: 25 }}>
              <div className={styles.cellSmall}>
                <Caption>별명</Caption>
              </div>
              <div>
                <NicknameInput value={nickname} onChange={(e: any) => setNickname(e.target.value)} style={{ width: "153px" }} />
              </div>
              <div className={styles.cellLarge}>
                <Caption>이야기 친구</Caption>
              </div>
              <RoundedPurpleButton
                label="중복 확인"
                type="button"
                className={styles.duplicateCheckButton}
                style={{ marginLeft: 30 }}
                onClick={handleCheckNickname}
                disabled={loading}
              />
            </div>

            {/* 메시지 */}
            <Message
              message={
                loading
                  ? "중복 확인 중..."
                  : error
                  ? error
                  : isDuplicate === false
                  ? "해당 별명은 이미 사용 중입니다."
                  : isDuplicate === true
                  ? "사용 가능한 별명입니다."
                  : ""
              }
              type={
                loading
                  ? "info"
                  : error
                  ? "error"
                  : isDuplicate === false
                  ? "error"
                  : isDuplicate === true
                  ? "success"
                  : "info"
              }
            />
          </div>

          <TextButton label="완료" type="button" onClick={handleComplete} className={styles.nextButton} disabled={loading} />
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default RegisterPage;
