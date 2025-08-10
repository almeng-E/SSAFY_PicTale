package com.pictale.auth.controller;

import com.pictale.auth.dto.request.KakaoOAuthLoginRequestDto;
import com.pictale.auth.dto.request.KakaoUserRegistReqeustDto;
import com.pictale.auth.dto.request.TokenReissueRequestDto;
import com.pictale.auth.dto.response.KakaoLoginResponseDto;
import com.pictale.auth.dto.response.KakaoUserInfoResponseDto;
import com.pictale.auth.dto.response.KakaoUserRegistResponseDto;
import com.pictale.auth.dto.response.LoginResponseDto;
import com.pictale.auth.service.KakaoOAuthService;
import com.pictale.user.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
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
@Tag(name = "OAuth API", description = "OAuth 인증 관련 API")
public class OAuthController {
    private final KakaoOAuthService kakaoOAuthService;
    private final UserService userService;
    @PostMapping("/kakao/login")
    @Operation(summary = "카카오 연동 로그인", description = "카카오 로그인 정보로 로그인 합니다.")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = KakaoUserRegistResponseDto.class)))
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
    @Operation(summary = "카카오 연동 회원가입", description = "카카오 로그인 정보로 회원가입 합니다.")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = LoginResponseDto.class)))
    public ResponseEntity<LoginResponseDto> kakaoUserRegist(
            @RequestBody @Valid KakaoUserRegistReqeustDto kakaoUserRegistReqeustDto
            ){
        LoginResponseDto loginResponseDto = kakaoOAuthService.kakaoRegist(kakaoUserRegistReqeustDto);
        return ResponseEntity.ok(loginResponseDto);
    }
}
