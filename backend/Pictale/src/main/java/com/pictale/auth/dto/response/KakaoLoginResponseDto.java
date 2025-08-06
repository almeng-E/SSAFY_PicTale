package com.pictale.auth.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
public class KakaoLoginResponseDto {
    private String accessToken;
    private String refreshToken;
    private boolean isRegist;

    public KakaoLoginResponseDto(String accessToken,String refreshToken,boolean isRegist){
        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
        this.isRegist = isRegist;
    }
}
