package com.pictale.auth.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@AllArgsConstructor
public class KakaoUserRegistReqeustDto {
    
    @NotBlank(message = "이메일은 필수 입력입니다.")
    private String email;
    @NotBlank(message ="OAuthId는 필수 입력입니다.")
    private String kakaoId;
    @NotBlank(message ="유저 이름은 필수 입력입니다.")
    private String userName;
    @NotBlank(message ="OAuth Provider은 필수 입력입니다.")
    private String oauthProvider;
    @NotNull(message ="생일은 필수 입력입니다.")
    private LocalDate birthday;
    @NotBlank(message ="닉네임은 필수 입력입니다.")
    private String nickname;
}
