package com.pictale.auth.service;


import com.pictale.auth.dto.request.KakaoUserRegistReqeustDto;
import com.pictale.auth.dto.response.KakaoUserInfoResponseDto;
import com.pictale.auth.dto.response.LoginResponseDto;

public interface KakaoOAuthService {
    KakaoUserInfoResponseDto getKakaoUserInfo(String code);

    LoginResponseDto kakaoLogin(String email);
    LoginResponseDto kakaoRegist(KakaoUserRegistReqeustDto kakaoUserRegistReqeustDto);

}
