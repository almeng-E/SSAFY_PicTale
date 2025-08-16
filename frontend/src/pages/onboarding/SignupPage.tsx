import React, { useState } from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { Caption, TitleL, TitleS } from "../../components/atoms/Typography";
import styles from "../../styles/SignupPage.module.css";
import {
  SignupEmailInput,
  SignupPasswordInput,
  PasswordConfirmInput,
} from "../../components/atoms/Input";
import RoundedPurpleButton from "../../components/atoms/RoundedPurpleButton";
import NextButton from "../../assets/icons/Btn_NextStep.svg";
import { useRegist } from "../../contexts/RegistContext";
// import { useFindPassword } from "../../hooks/useFindPassword";

const SignupPage: React.FC = () => {
  // const {
  //   email,
  //   setEmail,
  //   token,
  //   setToken,
  //   loading,
  //   error,
  //   success,
  //   sendAuthCode,
  //   checkAuthCode,
  //   authCodeSent,
  //   authSuccess,
  //   authError,
  //   authLoading,
  // } = useFindPassword();
  
  const { registerData, setRegisterData } = useRegist();
  const handleNext = () => {
    // 간단한 유효성 체크 (원하면 더 추가)
    if (!registerData.email) {
      alert("이메일을 입력하세요.");
      return;
    }
    if (!registerData.password) {
      alert("비밀번호를 입력하세요.");
      return;
    }

    // 이미 setRegisterData는 controlled input으로 업데이트 되어 있으므로 바로 이동
    navigate("/onboarding/register"); // 절대 경로로 이동
  };
  return (
    <OnboardingLayout>
      <div className={styles.container}>
        <div className={styles.overlay} />
        <div className={styles.content}>

          <div>
            <TitleS className={styles.title}>회원가입</TitleS>
            <div className={styles.rowContainer}>
              <div className={styles.row}>
                <div className={styles.cellSmall}>
                  <Caption className={styles.SignupEmailInput}
                    style={{ fontSize: '20px' }}
                  >이메일</Caption>
                </div>
                <div className={styles.cellLarge}>
                  <SignupEmailInput
                    value={registerData.email}
                    onChange={(e: any) =>
                      setRegisterData((prev) => ({ ...prev, email: e.target.value }))
                    }
                  />
                </div>
                <div className={styles.cellSmall}>
                  <RoundedPurpleButton
                    label="중복 확인"
                    type="button"
                    className={styles.duplicateCheckButton}
                  />
                </div>
              </div>
              <div className={styles.row}>
                <div className={styles.cellSmall}>
                  <Caption
                    className={styles.PasswordConfirmInput}
                    style={{ fontSize: '20px' }}
                  >비밀번호</Caption>
                </div>
                <div className={styles.cellLarge} style={{ flex: 4 }}>
                  <SignupPasswordInput style={{
                    justifyContent: "center"
                  }} />
                </div>
              </div>
              <div className={styles.row}>
                <div className={styles.cellSmall}>
                  <div className={styles.cellContent}>
                    <Caption className={styles.PasswordConfirmInput}
                      style={{ fontSize: '20px' }}>
                      비밀번호
                      <br />
                      확인
                    </Caption>
                  </div>
                </div>
                <div className={styles.cellLarge} style={{ flex: 4 }}>
                  <SignupPasswordInput style={{
                    justifyContent: "center"
                  }} />
                </div>
              </div>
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
