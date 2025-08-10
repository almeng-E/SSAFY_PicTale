package com.pictale.user.dto.response;

import com.pictale.user.domain.User;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@AllArgsConstructor
public class UserMyInfoResponseDto {
    private String userName;
    private String nickname;
    private String profileImage;
    private LocalDate birthday;
    private boolean state;
    private int followerCount ;
    private int taleCount;
    //todo: tale service완성되면 가져오기
    public static UserMyInfoResponseDto of(User user, int followerCount , int taleCount) {
        return new UserMyInfoResponseDto(
                user.getUserName(),
                user.getNickname(),
                user.getProfileImage(),
                user.getBirthday(),
                user.isState(),
                followerCount,
                taleCount
        );
    }
}
