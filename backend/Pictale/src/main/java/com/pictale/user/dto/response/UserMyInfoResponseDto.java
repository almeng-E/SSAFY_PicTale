package com.pictale.user.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@AllArgsConstructor
public class UserMyInfoResponseDto {
    private String email;
    private String userName;
    private String nickname;
    private String profileImage;
    private LocalDate birthday;
    private boolean state;
}
