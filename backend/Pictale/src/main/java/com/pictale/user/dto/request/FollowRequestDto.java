package com.pictale.user.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "팔로우 요청 DTO")
public class FollowRequestDto {

    @Schema(description = "팔로우할 사용자 닉네임", example = "5")
    @NotBlank(message = "닉네임은 필수입니다.")
    private String followNickname;
}
