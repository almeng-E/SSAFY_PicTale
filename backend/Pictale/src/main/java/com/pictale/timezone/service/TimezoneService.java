package com.pictale.timezone.service;

import com.pictale.timezone.dto.TimezoneResponseDto;

import java.util.List;

public interface TimezoneService {
    List<TimezoneResponseDto> getAllTimezones();
    TimezoneResponseDto getTimezoneById(Long id);

}
