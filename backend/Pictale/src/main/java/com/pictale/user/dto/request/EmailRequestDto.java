package com.pictale.user.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "이메일 요청 DTO")
public class EmailRequestDto {

    @Schema(description = "사용자 이메일", example = "test@test.com")
    @Email(message = "이메일 형식이 아닙니다.")
    @NotBlank
    private String email;
}
