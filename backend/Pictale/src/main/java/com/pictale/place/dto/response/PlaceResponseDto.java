package com.pictale.place.dto.response;

import com.pictale.place.domain.Place;
import com.pictale.subject.dto.response.SubjectResponseDto;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
@Schema(description = "장소 응답 DTO")
public class PlaceResponseDto {

    @Schema(description = "장소 ID", example = "1")
    private final Long placeId;

    @Schema(description = "장소가 속한 주제 정보")
    private final SubjectResponseDto subject;

    @Schema(description = "장소 영문 이름", example = "house")
    private final String placeName;

    @Schema(description = "장소 한글 이름", example = "집")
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
