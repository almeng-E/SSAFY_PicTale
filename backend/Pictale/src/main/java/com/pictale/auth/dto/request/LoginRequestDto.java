package com.pictale.auth.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.media.Schema.RequiredMode;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "이메일/비밀번호 로그인 요청 DTO")
public class LoginRequestDto {

    @Schema(
            description = "사용자 이메일",
            example = "test@test.com",
            format = "email",
            requiredMode = RequiredMode.REQUIRED
    )
    @NotBlank(message = "이메일은 필수 입력 필드 입니다.")
    @Email(message = "잘못된 이메일 형식입니다.")
    private String email;

    @Schema(
            description = "사용자 비밀번호 (4~30자)",
            example = "1234",
            minLength = 4,
            maxLength = 30,
            requiredMode = RequiredMode.REQUIRED
    )
    @Size(min = 4, max = 30, message = "4-30자 사이의 비밀번호를 입력하세요.")
    private String password;
}
