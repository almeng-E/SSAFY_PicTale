package com.pictale.user.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@AllArgsConstructor
@Schema(description = "회원 정보 수정 요청 DTO")
public class UserUpdateRequestDto {

    @Schema(
            name = "userName",
            description = "사용자 이름",
            example = "홍길동",
            requiredMode = Schema.RequiredMode.REQUIRED
    )
    @NotBlank(message = "이름은 필수입니다.")
    private String userName;

    @Schema(
            name = "birthday",
            description = "생년월일(yyyy-MM-dd)",
            example = "2010-05-03"
    )
    @NotNull(message = "생년월일은 필수입니다.")
    private LocalDate birthday;

    @Schema(
            name = "nickname",
            description = "닉네임",
            example = "PictaleUser",
            requiredMode = Schema.RequiredMode.REQUIRED
    )
    @NotBlank(message = "닉네임은 필수입니다.")
    private String nickname;
    
}
