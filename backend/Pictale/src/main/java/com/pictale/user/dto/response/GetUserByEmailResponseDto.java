package com.pictale.user.dto.response;

import com.pictale.user.domain.User;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@AllArgsConstructor
@Schema(description = "이메일로 사용자 조회 응답 DTO")
public class GetUserByEmailResponseDto {

    @Schema(name = "userName", description = "사용자 이름", example = "홍길동")
    private String userName;

    @Schema(name = "nickname", description = "사용자 닉네임", example = "PictaleUser")
    private String nickname;

    @Schema(name = "profileImage", description = "프로필 이미지 URL", example = "https://example.com/profile.jpg")
    private String profileImage;

    @Schema(name = "birthday", description = "생년월일(yyyy-MM-dd)", example = "2010-05-03")
    private LocalDate birthday;

    @Schema(name = "state", description = "계정 활성 상태", example = "true")
    private boolean state;

    @Schema(name = "followerCount", description = "팔로워 수", example = "12")
    private int followerCount ;

    @Schema(name = "taleCount", description = "작성한 그림책 수", example = "5")
    private int taleCount;
    //todo: tale service완성되면 가져오기

    public static GetUserByEmailResponseDto of(User user, int followerCount,int taleCount) {
        return new GetUserByEmailResponseDto(
                user.getUserName(),
                user.getNickname(),
                user.getProfileImage(),
                user.getBirthday(),
                user.isState(),
                followerCount,
                taleCount
        );
    }

    public static GetUserByEmailResponseDto deletedUser() {
        return new GetUserByEmailResponseDto(
                "탈퇴한 사용자",
                "알 수 없음",
                null,
                null,
                false,
                0,
                0
        );
    }
}
