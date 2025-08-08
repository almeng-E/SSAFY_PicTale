package com.pictale.auth.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class KakaoOAuthLoginRequestDto {
    @NotBlank(message = "Code는 필수입니다.")
    private String code;
}
