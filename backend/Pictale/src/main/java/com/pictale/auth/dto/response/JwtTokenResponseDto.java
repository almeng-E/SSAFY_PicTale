package com.pictale.auth.dto.response;

import lombok.Getter;

@Getter
public class JwtTokenResponseDto {
    private final String accessToken;
    private final String refreshToken;

    public JwtTokenResponseDto(String accessToken,String refreshToken){
        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
    }
}