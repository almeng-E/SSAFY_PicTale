package com.pictale.user.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@AllArgsConstructor
@Schema(description = "회원가입 요청 DTO")
public class UserRegisterRequestDto {

    @Schema(
            name = "email",
            description = "사용자 이메일",
            example = "test@test.com",
            requiredMode = Schema.RequiredMode.REQUIRED
    )
    @NotBlank(message = "이메일은 필수입니다.")
    @Email(message = "올바른 이메일 형식이 아닙니다.")
    private String email;

    @Schema(
            name = "password",
            description = "비밀번호(최소 4자)",
            example = "password123!",
            requiredMode = Schema.RequiredMode.REQUIRED
    )
    @NotBlank(message = "비밀번호는 필수입니다.")
    @Size(min = 4, message = "비밀번호는 최소 4자 이상이어야 합니다.")
    private String password;

    @Schema(
            name = "nickname",
            description = "닉네임",
            example = "PictaleUser",
            requiredMode = Schema.RequiredMode.REQUIRED
    )
    @NotBlank(message = "닉네임은 필수입니다.")
    private String nickname;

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
    private LocalDate birthday;
}
