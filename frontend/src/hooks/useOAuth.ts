// src/hooks/useOAuthLoginRegister.ts
import { useState } from "react";
import {
    KakaoOAuthLogin,
    GoogleOAuthLogin,
    KakaoOAuthRegister,
    GoogleOAuthRegister
} from "../services/login.service";

import type { OauthResponse, LoginResponse, RegisterRequest } from "../services/login.service";

export type OauthProvider = "kakao" | "google";

export const useOAuthLoginRegister = () => {
    const [oauthLoginLoading, setoauthLoginLoading] = useState(false);
    const [oauthLoginError, setoauthLoginError] = useState<string | null>(null);

    // 로그인 (OAuth code → OauthResponse)
    const oauthLogin = async (provider: OauthProvider, code: string): Promise<OauthResponse> => {
        setoauthLoginLoading(true);
        setoauthLoginError(null);
        try {
            if (provider === "kakao") {
                return await KakaoOAuthLogin(code);
            } else {
                return await GoogleOAuthLogin(code);
            }
        } catch (err: any) {
            setoauthLoginError(err.message ?? "OAuth 로그인 실패");
            throw err;
        } finally {
            setoauthLoginLoading(false);
        }
    };

    // 회원가입 (추가 정보 포함 RegisterRequest → LoginResponse)
    const oauthRegister = async (provider: OauthProvider, data: RegisterRequest): Promise<LoginResponse> => {
        setoauthLoginLoading(true);
        setoauthLoginError(null);
        try {
            if (provider === "kakao") {
                return await KakaoOAuthRegister(data);
            } else {
                return await GoogleOAuthRegister(data);
            }
        } catch (err: any) {
            setoauthLoginError(err.message ?? "OAuth 회원가입 실패");
            throw err;
        } finally {
            setoauthLoginLoading(false);
        }
    };

    return { oauthLogin, oauthRegister, oauthLoginLoading, oauthLoginError };
};
