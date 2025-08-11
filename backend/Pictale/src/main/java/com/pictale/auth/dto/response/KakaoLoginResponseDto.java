package com.pictale.auth.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "카카오 로그인 결과 응답 DTO")
public class KakaoLoginResponseDto {

    @Schema(description = "발급된 Access Token", example = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...")
    private String accessToken;

    @Schema(description = "발급된 Refresh Token", example = "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9...")
    private String refreshToken;

    @Schema(description = "신규 회원가입 여부", example = "false")
    private boolean isRegist;
}
