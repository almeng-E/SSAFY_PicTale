import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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

const SignupPage: React.FC = () => {
  const navigate = useNavigate();

  // Email verification context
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

  // Shared register data context
  const { registerData, setRegisterData } = useRegist();
  const [authCodeSent, setAuthCodeSent] = useState(false);
  // local states
  const [token, setToken] = useState<string>("");
  const [passwordConfirm, setPasswordConfirm] = useState<string>("");

  const [passwordError, setPasswordError] = useState<string | null>(null);

  // 이메일 입력 핸들러
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setEmail(v);
    setRegisterData((prev) => ({ ...prev, email: v }));
  };

  // 인증코드 input 핸들러
  const handleTokenChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setToken(e.target.value);
  };

  // 비밀번호 입력 핸들러
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setRegisterData((prev) => ({ ...prev, password: v }));

    if (passwordConfirm && v !== passwordConfirm) {
      setPasswordError("비밀번호가 일치하지 않습니다.");
    } else {
      setPasswordError(null);
    }
  };

  // 비밀번호 확인 핸들러 (실시간 검사)
  const handlePasswordConfirmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setPasswordConfirm(v);

    if (registerData.password && v !== registerData.password) {
      setPasswordError("비밀번호가 일치하지 않습니다.");
    } else {
      setPasswordError(null);
    }
  };

  // 중복 확인 클릭: checkDuplicate (서버 호출)
  const handleCheckDuplicate = async () => {
    try {
      await checkDuplicate();
      setAuthCodeSent(true);
    } catch (err) {
      console.error("중복 체크 실패:", err);
      setAuthCodeSent(false);
    }
  };

  // 인증 확인 클릭
  const handleVerify = async () => {
    try {
      await verifyCode(token);
    } catch (err) {
      console.error("인증 실패:", err);
    }
  };

  // 다음 버튼 클릭 핸들러 (유효성 검사 후 navigate)
  const handleNext = () => {
    if (!registerData.email) {
      alert("이메일을 입력하세요.");
      return;
    }
    if (!registerData.password) {
      alert("비밀번호를 입력하세요.");
      return;
    }
    if (passwordConfirm !== registerData.password) {
      setPasswordError("비밀번호가 일치하지 않습니다.");
      return;
    }
    if (verifySuccess !== true) {
      alert("이메일 인증을 완료해주세요.");
      return;
    }

    navigate("/onboarding/register");
  };

  return (
    <OnboardingLayout>
      <div className={styles.container}>
        <div className={styles.overlay} />
        <div className={styles.content}>
          {(duplicateLoading || verifyLoading) && (
            <div className={styles.loadingOverlay} style={{ position: "absolute", inset: 0, zIndex: 30 }}>
              <div>전송 중...</div>
            </div>
          )}

          <div>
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
                    className={styles.duplicateCheckButton}
                    onClick={handleCheckDuplicate}
                    disabled={duplicateLoading || !registerData.email}
                  />
                </div>
              </div>

              <div style={{ marginTop: 8 }}>
                {duplicateError && <div className={styles.duplicateText}>{duplicateError}</div>}
                {isDuplicate === false && <div className={styles.duplicateText} style={{ color: "green" }}>사용 가능한 이메일입니다.</div>}
                {isDuplicate === true && <div className={styles.duplicateText} style={{ color: "red" }}>이미 사용중인 이메일입니다.</div>}
                {authCodeSent && <div className={styles.duplicateText} style={{ color: "blue" }}>인증번호가 발송되었습니다.</div>}
              </div>

              {/* 인증 코드 입력 + 인증 확인 */}
              <div className={styles.row} style={{ marginTop: 12 }}>
                <div className={styles.cellSmall}>
                  <Caption className={styles.SignupEmailInput} style={{ fontSize: "20px" }}>인증코드</Caption>
                </div>
                <div className={styles.cellLarge}>
                  <SignupEmailInput value={token} onChange={handleTokenChange} />
                </div>
                <div className={styles.cellSmall}>
                  <RoundedPurpleButton
                    label={verifyLoading ? "확인중..." : "인증 확인"}
                    type="button"
                    className={styles.duplicateCheckButton}
                    onClick={handleVerify}
                    disabled={verifyLoading || !token}
                  />
                </div>
              </div>

              <div style={{ marginTop: 8 }}>
                {verifyError && <div className={styles.duplicateText} style={{ color: "red" }}>{verifyError}</div>}
                {verifySuccess && <div className={styles.duplicateText} style={{ color: "green" }}>이메일 인증이 완료되었습니다.</div>}
              </div>

              {/* 비밀번호 */}
              <div className={styles.row} style={{ marginTop: 12 }}>
                <div className={styles.cellSmall}>
                  <Caption className={styles.PasswordConfirmInput} style={{ fontSize: "20px" }}>비밀번호</Caption>
                </div>
                <div className={styles.cellLarge} style={{ flex: 4 }}>
                  <SignupPasswordInput
                    style={{ justifyContent: "center" }}
                    value={registerData.password ?? ""}
                    onChange={handlePasswordChange}
                  />
                </div>
              </div>

              {/* 비밀번호 확인 */}
              <div className={styles.row} style={{ marginTop: 12 }}>
                <div className={styles.cellSmall}>
                  <div className={styles.cellContent}>
                    <Caption className={styles.PasswordConfirmInput} style={{ fontSize: "20px" }}>
                      비밀번호
                      <br />
                      확인
                    </Caption>
                  </div>
                </div>
                <div className={styles.cellLarge} style={{ flex: 4 }}>
                  <SignupPasswordInput
                    style={{ justifyContent: "center" }}
                    value={passwordConfirm}
                    onChange={handlePasswordConfirmChange}
                  />
                </div>
              </div>

              {passwordError && <div style={{ color: "red", marginTop: 4 }}>{passwordError}</div>}
            </div>
          </div>

          {/* 여기서는 Link 대신 img onClick 사용 (요청하신 대로) */}
          <div className={styles.nextButton} style={{ cursor: "pointer" }}>
            <img src={NextButton} alt="다음" style={{ width: 91, height: 84 }} onClick={handleNext} />
          </div>
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default SignupPage;
