package com.pictale.user.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@AllArgsConstructor
public class UserUpdateRequestDto {
    @NotBlank(message = "이름은 필수입니다.")
    @JsonProperty("user_name")
    private String userName;

    @JsonProperty("birthday")
    @NotNull(message = "생년월일은 필수입니다.")
    private LocalDate birthday;

    @JsonProperty("nickname")
    @NotBlank(message = "닉네임은 필수입니다.")
    private String nickname;
    
}
