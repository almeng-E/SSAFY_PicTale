package com.pictale.timezone.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class TimezoneRequestDto {

    @NotBlank(message = "시간대(영문)을 입력해주세요")
    @Size(max = 50, message = "시간대는 50자를 초과할 수 없습니다.")
    private final String timezoneName;

    @NotBlank(message = "시간대(한글)을 입력해주세요")
    @Size(max = 50, message = "시간대(한글)는 50자를 초과할 수 없습니다.")
    private final String timezoneNameKr;

}
