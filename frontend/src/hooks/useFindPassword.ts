import { useState } from "react";
import {requestAuthCode, verifyAuthCode} from "../services/findPassword.service";
import type {  RequestAuthCodeDto, VerifyAuthCodeDto } from "../services/login.service";

export const useFindPassword = () => {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [authCodeSent, setAuthCodeSent] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState(false);

  // 인증 코드 전송
  const sendAuthCode = async () => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      const data: RequestAuthCodeDto = { email };
      await requestAuthCode(data);
      setAuthCodeSent(true);
      setSuccess(true);
    } catch (err: any) {
      setError(err.response?.data?.message || "인증 코드 전송 실패");
      setAuthCodeSent(false);
      setSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  // 인증 코드 검증
  const checkAuthCode = async () => {
    setAuthLoading(true);
    setAuthError(null);
    setAuthSuccess(false);
    try {
      const data: VerifyAuthCodeDto = { email, token };
      await verifyAuthCode(data);
      setAuthSuccess(true);
    } catch (err: any) {
      setAuthError(err.response?.data?.message || "인증 코드 검증 실패");
      setAuthSuccess(false);
    } finally {
      setAuthLoading(false);
    }
  };

  return {
    email,
    setEmail,
    token,
    setToken,
    loading,
    error,
    success,
    sendAuthCode,
    checkAuthCode,
    authCodeSent,
    authLoading,
    authError,
    authSuccess,
  };
};