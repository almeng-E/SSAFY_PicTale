package com.pictale.auth.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@AllArgsConstructor
@Schema(description = "카카오 사용자 회원가입 요청 DTO")
public class KakaoUserRegistReqeustDto {

    @Schema(description = "사용자 이메일", example = "user@kakao.com")
    @NotBlank(message = "이메일은 필수 입력입니다.")
    private String email;

    @Schema(description = "카카오 OAuth ID", example = "1234567890")
    @NotBlank(message ="OAuthId는 필수 입력입니다.")
    private String kakaoId;

    @Schema(description = "사용자 이름", example = "홍길동")
    @NotBlank(message ="유저 이름은 필수 입력입니다.")
    private String userName;

    @Schema(description = "OAuth 제공자", example = "kakao")
    @NotBlank(message ="OAuth Provider은 필수 입력입니다.")
    private String oauthProvider;

    @Schema(description = "생일", example = "1990-01-01")
    @NotNull(message ="생일은 필수 입력입니다.")
    private LocalDate birthday;

    @Schema(description = "닉네임", example = "길동이")
    @NotBlank(message ="닉네임은 필수 입력입니다.")
    private String nickname;
}
