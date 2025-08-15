import api from "../config/axiosInstance";

export interface RequestAuthCodeDto { email: string }
export interface VerifyAuthCodeDto { email: string; authCode: string }

export const requestAuthCode = (data: RequestAuthCodeDto) =>
  api.post("/validate-email/password", data);

export const verifyAuthCode = (data: VerifyAuthCodeDto) =>
  api.post("/validate-email/verify-password", data);