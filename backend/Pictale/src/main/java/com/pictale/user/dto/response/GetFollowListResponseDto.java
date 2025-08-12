package com.pictale.user.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "팔로우 리스트 응답 DTO")
public class GetFollowListResponseDto {
    @Schema(
            name = "email",
            description = "사용자 이메일",
            example = "test@test.com"
    )
    private String email;
    @Schema(
            name = "nickname",
            description = "사용자 닉네임",
            example = "PictaleUser"
    )
    private String nickname;

}
