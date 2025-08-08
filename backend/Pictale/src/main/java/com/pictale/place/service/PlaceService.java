package com.pictale.place.service;

import com.pictale.place.dto.response.PlaceResponseDto;

import java.util.List;

public interface PlaceService {
    List<PlaceResponseDto> getAllPlaces();
    PlaceResponseDto getPlaceById(Long id);
    List<PlaceResponseDto> getPlacesBySubjectId(Long subjectId);

}
