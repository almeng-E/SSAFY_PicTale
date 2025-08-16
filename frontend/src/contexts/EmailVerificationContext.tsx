import React, { createContext, useContext, useState, ReactNode } from "react";
import { emailDuplicateCheck, emailVerification } from "../services/login.service";

interface EmailVerificationState {
  email: string;
  setEmail: (email: string) => void;

  // duplicate check
  isDuplicate: boolean | null; // null = not checked yet
  duplicateLoading: boolean;
  duplicateError: string | null;
  checkDuplicate: () => Promise<boolean>;

  // verification
  verifyLoading: boolean;
  verifyError: string | null;
  verifySuccess: boolean | null; // null = not attempted
  verifyCode: (token: string) => Promise<void>;
}

const EmailVerificationContext = createContext<EmailVerificationState | undefined>(undefined);

export const EmailVerificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [email, setEmail] = useState<string>("");

  // duplicate check state
  const [isDuplicate, setIsDuplicate] = useState<boolean | null>(null);
  const [duplicateLoading, setDuplicateLoading] = useState(false);
  const [duplicateError, setDuplicateError] = useState<string | null>(null);

  // verification state
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [verifySuccess, setVerifySuccess] = useState<boolean | null>(null);

  const checkDuplicate = async (): Promise<boolean> => {
    if (!email) {
      setDuplicateError("이메일을 입력하세요.");
      setIsDuplicate(null);
      throw new Error("이메일 없음");
    }

    setDuplicateLoading(true);
    setDuplicateError(null);
    try {
      const duplicate = await emailDuplicateCheck(email);
      // emailDuplicateCheck이 'true'를 반환하면 '중복 있음'인지 '사용가능'인지 서버 규약에 따라 해석하세요.
      // 여기서는 `true` = 중복(이미 사용 중) 라고 가정합니다.
      setIsDuplicate(duplicate);
      return duplicate;
    } catch (err: any) {
      setDuplicateError(err.message ?? "중복 체크 실패");
      setIsDuplicate(null);
      throw err;
    } finally {
      setDuplicateLoading(false);
    }
  };

  const verifyCode = async (token: string): Promise<void> => {
    if (!email) {
      setVerifyError("이메일을 먼저 입력하세요.");
      setVerifySuccess(false);
      throw new Error("이메일 없음");
    }
    if (!token) {
      setVerifyError("인증 코드를 입력하세요.");
      setVerifySuccess(false);
      throw new Error("토큰 없음");
    }

    setVerifyLoading(true);
    setVerifyError(null);
    try {
      await emailVerification({ email, token });
      setVerifySuccess(true);
      return;
    } catch (err: any) {
      setVerifyError(err.message ?? "인증 실패");
      setVerifySuccess(false);
      throw err;
    } finally {
      setVerifyLoading(false);
    }
  };

  return (
    <EmailVerificationContext.Provider
      value={{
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
      }}
    >
      {children}
    </EmailVerificationContext.Provider>
  );
};

export const useEmailVerification = (): EmailVerificationState => {
  const ctx = useContext(EmailVerificationContext);
  if (!ctx) throw new Error("useEmailVerification must be used within an EmailVerificationProvider");
  return ctx;
};
