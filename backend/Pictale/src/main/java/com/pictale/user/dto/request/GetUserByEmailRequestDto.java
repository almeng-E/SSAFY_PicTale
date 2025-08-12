package com.pictale.user.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "이메일로 사용자 조회 요청 DTO")
public class GetUserByEmailRequestDto {

    @Schema(description = "조회할 사용자 이메일", example = "test@test.com")
    @NotBlank(message = "이메일은 필수입니다.")
    private String email;
}
