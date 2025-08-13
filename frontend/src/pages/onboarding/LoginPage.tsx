import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { LoginIdInput, LoginPasswordInput } from '../../components/atoms/Input';
import { TitleM } from "../../components/atoms/Typography";
import styles from "../../styles/LoginPage.module.css";
import LoginButton from "../../components/atoms/LoginButton";
import Google from "../../assets/icons/Btn_Google.svg";
import Kakao from "../../assets/icons/Btn_Kakao.svg";

const LoginPage: React.FC = () => {
  return (
    <OnboardingLayout>
      <div className={styles.container}>
        <div className={styles.overlay} />
        <div className={styles.content}>
          <TitleM className={styles.title}>PicTale</TitleM>
          
          <form
            style={{
              margin:0
            }}
           className={styles.form}>
            <LoginIdInput />
            <LoginPasswordInput/>
            
            {/* 소셜 로그인과 비밀번호 찾기를 가로 배치 */}
            <div className={styles.socialAndPassword}>
              {/* 소셜 로그인 */}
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

              {/* 비밀번호 찾기 */}
              <div className={styles.forgotPassword}>
                <a href="/onboarding/find-password">비밀번호를 잊으셨나요?</a>
              </div>
            </div>

            {/* 로그인 버튼 */}
            <LoginButton 
              label="로그인"
              type="submit" 
              buttonType="filled"
              className={styles.loginButton} 
            />
            
            {/* 회원가입 버튼 */}
            <LoginButton 
              label="회원가입"
              to="/onboarding/signup"
              buttonType="outlined"
              className={styles.signupButton}
            />

            {/* 로그인 없이 이용하기 */}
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