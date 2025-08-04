package com.pictale.user.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@AllArgsConstructor
public class UserUpdateRequestDto {
    @NotBlank(message = "이름은 필수입니다.")
    private String userName;

    @NotNull(message = "생년월일은 필수입니다.")
    private LocalDate birthday;

    @NotBlank(message = "닉네임은 필수입니다.")
    private String nickname;
    
}
