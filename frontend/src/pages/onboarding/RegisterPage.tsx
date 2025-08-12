import React from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { Caption, TitleS } from "../../components/atoms/Typography";
import styles from "../../styles/SignupPage.module.css";
import { NameInput, NicknameInput, BirthdateSelect } from "../../components/atoms/Input";
import RoundedPurpleButton from "../../components/atoms/RoundedPurpleButton";
import TextButton from "../../components/atoms/TextButton";

const RegisterPage: React.FC = () => {
  return (
    <OnboardingLayout>
      <div className={styles.container}>
        <div className={styles.overlay} />
        <div className={styles.content}>
          <div>
          <TitleS className={styles.title}>작가 등록</TitleS>
          
            <div className={styles.rowContainer}>
                <div className={styles.row}
                style={{marginBottom : 25 , marginTop: 25}}
                >
                  <div className={styles.cellSmall}>
                      <Caption>이름</Caption>
                  </div>
                  <div>
                    <NameInput style={{width: "153px"}}/>
                  </div>
                </div>
                <div className={styles.row}
                style={{marginBottom : 25 , marginTop: 25}}
                >
                  <div className={styles.cellSmall}>
                    <Caption>생년월일</Caption>
                  </div>
                  <div>
                    <BirthdateSelect />
                  </div>
                </div>
                <div className={styles.row}
                style={{marginBottom : 25 , marginTop: 25}}
                >
                  <div className={styles.cellSmall}>
                    <Caption>별명</Caption>
                  </div>
                  <div >
                    <NicknameInput style={{width: "153px"}}/>
                  </div>
                  <div className={styles.cellLarge}>
                    <Caption>이야기 친구</Caption>

                  </div>
                    <RoundedPurpleButton
                      label="중복 확인"
                      type="button"
                      className={styles.duplicateCheckButton}
                      style={{ marginLeft:30}}
                    />
                </div>
                <div className={styles.duplicateText}>
                  해당 별명은 이미 사용중입니다.
                </div>
            </div>
          </div>
          <TextButton
            label="완료"
            type="submit"
            onClick={() => window.location.href = '/onboarding/complete'}
            className={styles.nextButton}
          />
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default RegisterPage;
