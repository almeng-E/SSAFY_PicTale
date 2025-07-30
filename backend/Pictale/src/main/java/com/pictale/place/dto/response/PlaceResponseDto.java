package com.pictale.place.dto.response;

import com.pictale.place.domain.Place;
import com.pictale.subject.dto.SubjectResponseDto;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public class PlaceResponseDto {
    private final Long placeId;
    private final SubjectResponseDto subject;
    private final String placeName;
    private final String placeNameKr;

    public static PlaceResponseDto of(final Place place){
        return new PlaceResponseDto(
                place.getPlaceId(),
                SubjectResponseDto.of(place.getSubject()),
                place.getPlaceName(),
                place.getPlaceNameKr()
                );
    }
}
