package com.pictale.user.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class GetFollowListResponseDto {
    private String email;
    private String nickname;

}
