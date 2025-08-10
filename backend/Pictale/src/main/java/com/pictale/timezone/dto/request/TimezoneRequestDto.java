package com.pictale.timezone.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "시간대 요청 DTO")
public class TimezoneRequestDto {

    @Schema(name = "timezoneName", description = "시간대 영문명", example = "Morning", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotBlank(message = "시간대(영문)을 입력해주세요")
    @Size(max = 50, message = "시간대는 50자를 초과할 수 없습니다.")
    private final String timezoneName;

    @Schema(name = "timezoneNameKr", description = "시간대 한글명", example = "아침", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotBlank(message = "시간대(한글)을 입력해주세요")
    @Size(max = 50, message = "시간대(한글)는 50자를 초과할 수 없습니다.")
    private final String timezoneNameKr;
}
