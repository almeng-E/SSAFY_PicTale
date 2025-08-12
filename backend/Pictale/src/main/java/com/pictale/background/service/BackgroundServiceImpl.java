package com.pictale.background.service;

import com.pictale.background.dto.response.BackgroundResponseDto;
import com.pictale.common.exception.ErrorCode;
import com.pictale.common.exception.NotFoundException;
import com.pictale.place.domain.Place;
import com.pictale.place.dto.response.PlaceResponseDto;
import com.pictale.place.repository.PlaceRepository;
import com.pictale.timezone.domain.Timezone;
import com.pictale.timezone.dto.response.TimezoneResponseDto;
import com.pictale.timezone.repository.TimezoneRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class BackgroundServiceImpl implements BackgroundService{

    private final PlaceRepository placeRepository;
    private final TimezoneRepository timezoneRepository;

    @Override
    public BackgroundResponseDto getBackgroundImage(Long placeId, Long timezoneId) {
        // 기본값 처리
        if (timezoneId == null) {
            timezoneId = 1L;
        }

        // place 조회
        Place place = placeRepository.findById(placeId)
                .orElseThrow(() -> new NotFoundException(ErrorCode.INVALID_INPUT_VALUE));

        // timezone 조회
        Timezone timezone = timezoneRepository.findById(timezoneId)
                .orElseThrow(() -> new NotFoundException(ErrorCode.INVALID_INPUT_VALUE));

        // DTO 매핑
        PlaceResponseDto placeDto = PlaceResponseDto.of(place);
        TimezoneResponseDto timezoneDto = TimezoneResponseDto.of(timezone);

        return BackgroundResponseDto.of(placeDto, timezoneDto);
    }
}
