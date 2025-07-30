package com.pictale.timezone.service;

import com.pictale.common.exception.ErrorCode;
import com.pictale.common.exception.NotFoundException;
import com.pictale.timezone.domain.Timezone;
import com.pictale.timezone.dto.TimezoneResponseDto;
import com.pictale.timezone.repository.TimezoneRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class TimezoneServiceImpl implements TimezoneService {

    private final TimezoneRepository timezoneRepository;

    @Transactional
    public List<TimezoneResponseDto> getAllTimezones(){
        final List<Timezone> timezones = timezoneRepository.findAll();
        return timezones.stream()
                .map(TimezoneResponseDto::of)
                .toList();
    }

    @Transactional(readOnly = true)
    public TimezoneResponseDto getTimezoneById(Long id){
        Timezone timezone = timezoneRepository.findById(id)
                .orElseThrow(() -> new NotFoundException(ErrorCode.INVALID_INPUT_VALUE));
        return TimezoneResponseDto.of(timezone);
    }
}
