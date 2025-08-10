package com.pictale.user.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "이메일 인증 요청 DTO")
public class EmailVerificationRequestDto {

    @Schema(description = "사용자 이메일", example = "test@test.com")
    @Email(message = "이메일 형식이 아닙니다.")
    @NotBlank
    private String email;

    @Schema(description = "이메일 인증 코드", example = "123456")
    @NotBlank(message = "토큰은 필수 입력입니다.")
    private String token;
}
