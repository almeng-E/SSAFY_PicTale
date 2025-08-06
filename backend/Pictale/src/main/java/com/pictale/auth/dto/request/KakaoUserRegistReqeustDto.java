package com.pictale.auth.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@AllArgsConstructor
public class KakaoUserRegistReqeustDto {
    private String email;
    private String kakaoId;
    private String userName;
    private String oauthProvider;
    private LocalDate birthday;
    private String nickname;
}
