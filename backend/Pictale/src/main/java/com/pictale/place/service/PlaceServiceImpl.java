package com.pictale.place.service;

import com.pictale.common.exception.ErrorCode;
import com.pictale.common.exception.NotFoundException;
import com.pictale.place.domain.Place;
import com.pictale.place.dto.response.PlaceResponseDto;
import com.pictale.place.repository.PlaceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class PlaceServiceImpl implements PlaceService{
    private final PlaceRepository placeRepository;

    @Transactional
    @Override
    public List<PlaceResponseDto> getAllPlaces() {
        final List<Place> places = placeRepository.findAll();
        return places.stream()
                .map(PlaceResponseDto::of)
                .toList();
    }

    @Transactional(readOnly = true)
    @Override
    public PlaceResponseDto getPlaceById(Long id) {
        Place place = placeRepository.findById(id)
                .orElseThrow(() -> new NotFoundException(ErrorCode.INVALID_INPUT_VALUE));
        return PlaceResponseDto.of(place);
    }

    @Transactional
    @Override
    public List<PlaceResponseDto> getPlacesBySubjectId(Long subjectId) {
        final List<Place> places = placeRepository.findAllBySubject_SubjectId(subjectId);
        return places.stream()
                .map(PlaceResponseDto::of)
                .toList();
    }
}
