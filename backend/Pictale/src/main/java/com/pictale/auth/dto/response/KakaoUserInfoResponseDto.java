package com.pictale.auth.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class KakaoUserInfoResponseDto {
    private String email;
    private String kakaoId;
    private String kakaoNickname;
}
