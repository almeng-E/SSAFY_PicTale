package com.pictale.timezone.dto;

import com.pictale.timezone.domain.Timezone;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public class TimezoneResponseDto {

    private final Long timezoneId;
    private final String timezoneName;
    private final String timezoneNameKr;

    public static TimezoneResponseDto of(final Timezone timezone){
        return new TimezoneResponseDto(
                timezone.getTimezoneId(),
                timezone.getTimezoneName(),
                timezone.getTimezoneNameKr()
        );
    }

}
