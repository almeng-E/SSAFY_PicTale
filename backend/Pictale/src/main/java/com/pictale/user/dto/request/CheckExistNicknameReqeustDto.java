package com.pictale.user.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "닉네임 중복 체크 요청 DTO")
public class CheckExistNicknameReqeustDto {

    @Schema(description = "중복 체크할 닉네임", example = "PictaleUser")
    @NotBlank(message = "닉네임 입력은 필수입니다.")
    String nickname;
}
