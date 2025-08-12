package com.pictale.auth.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "토큰 재발급 요청 DTO")
public class TokenReissueRequestDto {

    @Schema(description = "기존 발급된 Access Token", example = "eyJhbGciOiJIUzI1NiIsInR5cCI...")
    @NotBlank(message = "accessToken은 필수 입력입니다.")
    private String accessToken;

    @Schema(description = "기존 발급된 Refresh Token", example = "eyJhbGciOiJIUzUxMiIsInR5cCI6...")
    @NotBlank(message = "refreshToken은 필수 입력입니다.")
    private String refreshToken;
}
