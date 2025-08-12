package com.pictale.timezone.service;

import com.pictale.timezone.dto.response.TimezoneResponseDto;

import java.util.List;

public interface TimezoneService {
    List<TimezoneResponseDto> getAllTimezones();
    TimezoneResponseDto getTimezoneById(Long id);

}
