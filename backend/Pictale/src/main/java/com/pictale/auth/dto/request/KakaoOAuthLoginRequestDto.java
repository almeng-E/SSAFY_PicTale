package com.pictale.auth.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "카카오 OAuth 로그인 요청 DTO")
public class KakaoOAuthLoginRequestDto {

    @Schema(description = "카카오 인증 후 발급된 인가 코드", example = "abc123xyz")
    @NotBlank(message = "Code는 필수입니다.")
    private String code;
}
