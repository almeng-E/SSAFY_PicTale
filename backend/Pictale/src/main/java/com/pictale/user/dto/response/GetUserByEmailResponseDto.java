package com.pictale.user.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.pictale.user.domain.User;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@AllArgsConstructor
public class GetUserByEmailResponseDto {
    @JsonProperty("user_name")
    private String userName;
    private String nickname;
    @JsonProperty("profile_image")
    private String profileImage;
    private LocalDate birthday;
    private boolean state;
    @JsonProperty("follower_count")
    private int followerCount ;
    //    private int taleCount;
    //todo: tale service완성되면 가져오기
    public static GetUserByEmailResponseDto of(User user, int followerCount) {
        return new GetUserByEmailResponseDto(
                user.getUserName(),
                user.getNickname(),
                user.getProfileImage(),
                user.getBirthday(),
                user.isState(),
                followerCount
//                taleCount
        );
    }

    public static GetUserByEmailResponseDto deletedUser() {
        return new GetUserByEmailResponseDto(
                "탈퇴한 사용자",
                "알 수 없음",
                null,
                null,
                false,
                0
        );
    }
}
