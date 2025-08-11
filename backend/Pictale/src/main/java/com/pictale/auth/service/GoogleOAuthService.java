package com.pictale.auth.service;

import com.pictale.auth.dto.request.GoogleUserRegistRequestDto;
import com.pictale.auth.dto.response.GoogleUserInfoResponseDto;
import com.pictale.auth.dto.response.LoginResponseDto;

public interface GoogleOAuthService {

    GoogleUserInfoResponseDto getGoogleUserInfo(String code);
    LoginResponseDto googleLogin(String email);
    LoginResponseDto googleRegist(GoogleUserRegistRequestDto googleUserRegistRequestDto);

}
