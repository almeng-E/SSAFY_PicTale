package com.pictale.user.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "비밀번호 수정 요청 DTO")
public class UpdatePasswordRequestDto {

    @Schema(description = "새 비밀번호", example = "newPassword456!")
    @NotBlank(message = "재설정 비밀번호는 필수입니다.")
    String newPassword;
}
