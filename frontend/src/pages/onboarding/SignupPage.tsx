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
import { useEmailVerification } from "../../contexts/EmailVerificationContext";
import { Link } from "react-router-dom";
const SignupPage: React.FC = () => {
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

  // local states
  const [token, setToken] = useState<string>("");
  const [passwordConfirm, setPasswordConfirm] = useState<string>("");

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
    if (verifySuccess !== true) {
      alert("이메일 인증을 완료해주세요.");
      return;
    }

    // UI 그대로 - 다음 페이지로 이동
    window.location.href = "/onboarding/register";
  };

  // 이메일 입력 핸들러 (이메일 컨텍스트와 registerData 동기화)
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
  };

  // 중복 확인 클릭: checkDuplicate (서버 호출)
  const handleCheckDuplicate = async () => {
    try {
      await checkDuplicate();
      // 성공적으로 중복 여부 체크되면 (서버 로직에 따라) 인증 코드가 전송되도록 백엔드/컨텍스트를 구현하세요.
      // 만약 checkDuplicate가 전송을 수행하지 않는다면, sendAuthCode 같은 별도 함수가 필요합니다.
    } catch (err) {
      console.error("중복 체크 실패:", err);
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

  return (
    <OnboardingLayout>
      <div className={styles.container}>
        <div className={styles.overlay} />
        <div className={styles.content}>
          {/* 로딩 오버레이: 중복 확인/인증 전송 중 또는 인증 코드 확인 중일 때 */}
          {(duplicateLoading || verifyLoading) && (
            <div className={styles.loadingOverlay} style={{ position: "absolute", inset: 0, zIndex: 30 }}>
              {/* 스타일은 기존 CSS에 맞춰 조정하세요 */}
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
                  <SignupEmailInput
                    value={registerData.email ?? ""}
                    onChange={handleEmailChange}
                  />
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

              {/* 상태 메시지: 중복 체크 결과 / 에러 */}
              <div style={{ marginTop: 8 }}>
                {duplicateError && <div className={styles.duplicateText}>{duplicateError}</div>}
                {isDuplicate === false && <div className={styles.duplicateText} style={{ color: "green" }}>사용 가능한 이메일입니다.</div>}
                {isDuplicate === true && <div className={styles.duplicateText} style={{ color: "red" }}>이미 사용중인 이메일입니다.</div>}
                {/* 참고: "전송 완료" 메시지를 명시적으로 보여주려면 context에 authCodeSent 같은 변수를 추가하세요. */}
              </div>

              {/* 인증 코드 입력 + 인증 확인 */}
              <div className={styles.row} style={{ marginTop: 12 }}>
                <div className={styles.cellSmall}>
                  <Caption className={styles.SignupEmailInput} style={{ fontSize: "20px" }}>
                    인증코드
                  </Caption>
                </div>
                <div className={styles.cellLarge}>
                  <SignupEmailInput
                    value={token}
                    onChange={handleTokenChange}
                  />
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

              {/* 인증 결과 메시지 */}
              <div style={{ marginTop: 8 }}>
                {verifyError && <div className={styles.duplicateText} style={{ color: "red" }}>{verifyError}</div>}
                {verifySuccess && <div className={styles.duplicateText} style={{ color: "green" }}>이메일 인증이 완료되었습니다.</div>}
              </div>

              {/* 비밀번호 */}
              <div className={styles.row} style={{ marginTop: 12 }}>
                <div className={styles.cellSmall}>
                  <Caption className={styles.PasswordConfirmInput} style={{ fontSize: "20px" }}>
                    비밀번호
                  </Caption>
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
                    onChange={(e: any) => setPasswordConfirm(e.target.value)}
                  />
                </div>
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
