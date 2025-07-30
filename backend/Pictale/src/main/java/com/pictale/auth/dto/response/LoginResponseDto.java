package com.pictale.auth.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor
@Getter
public class LoginResponseDto {
    private String accessToken;

    public LoginResponseDto(String accessToken){
        this.accessToken = accessToken;
    }
}
