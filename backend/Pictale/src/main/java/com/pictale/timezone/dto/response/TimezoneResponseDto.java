package com.pictale.timezone.dto.response;

import com.pictale.timezone.domain.Timezone;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
@Schema(description = "시간대 응답 DTO")
public class TimezoneResponseDto {

    @Schema(name = "timezoneId", description = "시간대 ID", example = "1")
    private final Long timezoneId;

    @Schema(name = "timezoneName", description = "시간대 영문명", example = "Morning")
    private final String timezoneName;

    @Schema(name = "timezoneNameKr", description = "시간대 한글명", example = "아침")
    private final String timezoneNameKr;

    public static TimezoneResponseDto of(final Timezone timezone){
        return new TimezoneResponseDto(
                timezone.getTimezoneId(),
                timezone.getTimezoneName(),
                timezone.getTimezoneNameKr()
        );
    }

}
