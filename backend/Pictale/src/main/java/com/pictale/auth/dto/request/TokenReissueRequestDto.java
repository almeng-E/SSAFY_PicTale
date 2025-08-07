package com.pictale.auth.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class TokenReissueRequestDto {

    @NotBlank(message = "accessToken은 필수 입력입니다.")
    private String accessToken;
    @NotBlank(message = "refreshToken은 필수 입력입니다.")
    private String refreshToken;
}
