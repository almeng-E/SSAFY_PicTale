package com.pictale.user.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class FollowRequestDto {
    @NotBlank(message = "이메일은 필수입니다.")
    private String followeeEmail;
}
