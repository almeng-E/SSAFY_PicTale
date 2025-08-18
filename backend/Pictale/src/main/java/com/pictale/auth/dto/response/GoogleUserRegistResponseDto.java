package com.pictale.auth.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class GoogleUserRegistResponseDto {
    private String email;
    private String googleId;
    private String googleName;
    private String oauthProvider;
    private boolean isRegist;
}
