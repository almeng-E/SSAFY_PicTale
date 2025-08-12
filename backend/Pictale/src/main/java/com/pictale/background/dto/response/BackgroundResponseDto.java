package com.pictale.background.dto.response;

import com.pictale.place.dto.response.PlaceResponseDto;
import com.pictale.timezone.dto.response.TimezoneResponseDto;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public class BackgroundResponseDto {
    private final PlaceResponseDto place;
    private final TimezoneResponseDto timezone;
    private final String img;

    public static BackgroundResponseDto of(PlaceResponseDto placeDto, TimezoneResponseDto timezoneDto) {
        String imageUrl = String.format(
                "/images/backgrounds/%s/%s_%s.png",
                placeDto.getPlaceName(),
                placeDto.getPlaceName(),
                timezoneDto.getTimezoneName()
        );
        return new BackgroundResponseDto(placeDto, timezoneDto, imageUrl);
    }


}
