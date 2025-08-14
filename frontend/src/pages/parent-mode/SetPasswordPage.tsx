import React, { useState } from "react";
import { Caption, TitleS } from "../../components/atoms/Typography";
import styles from "../../styles/SignupPage.module.css";
import {
  SignupPasswordInput,
  ResetPasswordInput,
} from "../../components/atoms/Input";
import RoundedPurpleButton from "../../components/atoms/RoundedPurpleButton";
import TextButton from "../../components/atoms/TextButton";
import ParentModeLayout from "../../components/layouts/ParentModeLayout";

const SetPasswordPage: React.FC = () => {
  return (
    <ParentModeLayout
    pageTitle=""
    showEditButton={false}>
      <div className={styles.container}>
        <div className={styles.overlay}/>
        <div className={styles.content}>
          
        <div style={{ marginBottom: 100 }}>
          <div className="page-title" style={{ marginBottom: 60 }}>
            <TitleS className={styles.title}>비밀번호 재설정</TitleS>
          </div>
          
          <div className={styles.rowContainer}>
              <div className={styles.row}>
                  <div className={styles.cellSmall}>
                        <Caption className={styles.SignupEmailInput}
                        style={{ fontSize: '20px' }}
                        > 현재 
                        <br/>
                        비밀번호</Caption>
                  </div>
                  <div className={styles.cellLarge}>
                        <ResetPasswordInput/>
                  </div>
                  <div className={styles.cellSmall}>
                        <RoundedPurpleButton
                          label="확인"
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
                  <div className={styles.cellLarge} style={{flex: 4}}>
                      <SignupPasswordInput style={{ 
                        justifyContent:"center"
                        }}/>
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
                  <div className={styles.cellLarge} style={{flex: 4}}>
                      <SignupPasswordInput style={{ 
                        justifyContent:"center"
                        }}/>
                  </div>
              </div>
          </div>
        </div>
          <button
            type="submit"
            onClick={() => (window.location.href = "/onboarding/register")}
            className={styles.nextButton}
          >
            <TextButton
              label="완료"
              type="submit"
              onClick={() => window.location.href = '/onboarding/complete'}
              className={styles.nextButton}
            />
          </button>
        </div>
      </div>
    </ParentModeLayout>
  );
};

export default SetPasswordPage;
