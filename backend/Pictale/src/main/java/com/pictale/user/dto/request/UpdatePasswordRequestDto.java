package com.pictale.user.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class UpdatePasswordRequestDto {
    @NotBlank(message = "재설정 비밀번호는 필수입니다.")
    String newPassword;
}
