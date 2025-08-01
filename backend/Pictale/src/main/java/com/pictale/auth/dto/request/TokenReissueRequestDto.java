package com.pictale.auth.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class TokenReissueRequestDto {
    private String accessToken;
    private String refreshToken;
}
