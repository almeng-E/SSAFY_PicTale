package com.pictale.auth.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class LoginRequestDto {
    @NotBlank(message = "이메일은 필수 입력 필드 입니다.")
    @Email(message = "잘못된 이메일 형식입니다.")
    private String email;

    @Size(min = 4,max = 30,message = "4-30자 사이의 비밀번호를 입력하세요.")
    private String password;
}
