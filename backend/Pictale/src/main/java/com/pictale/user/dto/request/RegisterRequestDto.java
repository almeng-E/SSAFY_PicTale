package com.pictale.user.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@NoArgsConstructor
@Getter
public class RegisterRequestDto {
    //todo : notnyll 같은거 포함??
    private String email;
    private String password;
    private String nickname;
    private String userName;
    private LocalDate birthday;
}
