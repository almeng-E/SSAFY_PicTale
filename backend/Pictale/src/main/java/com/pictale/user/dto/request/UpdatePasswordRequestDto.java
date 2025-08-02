package com.pictale.user.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class UpdatePasswordRequestDto {
    @JsonProperty("new_password")
    @NotBlank(message = "재설정 비밀번호는 필수입니다.")
    String newPassword;
}
