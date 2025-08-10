package com.pictale.auth.controller;

import com.pictale.auth.dto.request.KakaoOAuthLoginRequestDto;
import com.pictale.auth.dto.request.KakaoUserRegistReqeustDto;
import com.pictale.auth.dto.response.KakaoLoginResponseDto;
import com.pictale.auth.dto.response.KakaoUserInfoResponseDto;
import com.pictale.auth.dto.response.KakaoUserRegistResponseDto;
import com.pictale.auth.dto.response.LoginResponseDto;
import com.pictale.auth.service.KakaoOAuthService;
import com.pictale.user.service.UserService;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.validation.Valid;

@RestController
@RequestMapping("/oauth")
@AllArgsConstructor
@Slf4j
public class OAuthController {
    private final KakaoOAuthService kakaoOAuthService;
    private final UserService userService;
    @PostMapping("/kakao/login")
    public ResponseEntity<Object> kakoLogin(
            @RequestBody @Valid KakaoOAuthLoginRequestDto kakaoOAuthLoginRequestDto
            ){

        KakaoUserInfoResponseDto kakaoUserInfoResponseDto = kakaoOAuthService.getKakaoUserInfo(kakaoOAuthLoginRequestDto.getCode());
        String email = kakaoUserInfoResponseDto.getEmail();

        if(userService.checkRegistedUser(kakaoUserInfoResponseDto.getEmail())){
            LoginResponseDto loginResponseDto = kakaoOAuthService.kakaoLogin(email);
            KakaoLoginResponseDto kakaoLoginResponseDto = new KakaoLoginResponseDto(loginResponseDto.getAccessToken(),loginResponseDto.getRefreshToken(),true);

            return ResponseEntity.ok(kakaoLoginResponseDto);
        }
        else{
            KakaoUserRegistResponseDto kakaoUserRegistResponseDto = new KakaoUserRegistResponseDto(
                    kakaoUserInfoResponseDto.getEmail(),
                    kakaoUserInfoResponseDto.getKakaoId(),
                    kakaoUserInfoResponseDto.getKakaoNickname(),
                    "kakao",
                    false
                    );
            return ResponseEntity.ok(kakaoUserRegistResponseDto);
        }
    }

    @PostMapping("/kakao/regist")
    public ResponseEntity<LoginResponseDto> kakaoUserRegist(
            @RequestBody @Valid KakaoUserRegistReqeustDto kakaoUserRegistReqeustDto
            ){
        LoginResponseDto loginResponseDto = kakaoOAuthService.kakaoRegist(kakaoUserRegistReqeustDto);
        return ResponseEntity.ok(loginResponseDto);
    }
}
