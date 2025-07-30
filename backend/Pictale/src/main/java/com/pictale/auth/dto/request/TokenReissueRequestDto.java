package com.pictale.auth.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class TokenReissueRequestDto {
    //todo : notnyll 같은거 포함??
    private String accessToken;
    private String refreshToken;
}
