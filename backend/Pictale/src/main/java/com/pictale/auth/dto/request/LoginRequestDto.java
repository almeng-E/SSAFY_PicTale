package com.pictale.auth.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@Getter
public class LoginRequestDto {
    //todo : notnyll 같은거 포함??
    private String email;
    private String password;
}
