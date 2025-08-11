package com.pictale.auth.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class GoogleLoginResponseDto {
    private String accessToken;
    private String refreshToken;
    private boolean isRegist;

}
