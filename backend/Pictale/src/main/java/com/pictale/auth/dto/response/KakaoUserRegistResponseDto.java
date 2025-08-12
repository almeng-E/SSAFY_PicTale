package com.pictale.auth.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "카카오 사용자 회원가입 결과 응답 DTO")
public class KakaoUserRegistResponseDto {

    @Schema(description = "사용자 이메일", example = "user@example.com")
    private String email;

    @Schema(description = "카카오 OAuth ID", example = "1234567890123456789")
    private String kakaoId;

    @Schema(description = "카카오 닉네임", example = "카카오닉")
    private String kakaoNickname;

    @Schema(description = "OAuth 제공자", example = "kakao")
    private String oauthProvider;

    @Schema(description = "회원가입 완료 여부", example = "true")
    private boolean isRegist;
}
