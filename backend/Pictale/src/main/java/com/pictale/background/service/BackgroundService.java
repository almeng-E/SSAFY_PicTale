package com.pictale.background.service;

import com.pictale.background.dto.response.BackgroundResponseDto;

public interface BackgroundService {
    BackgroundResponseDto getBackgroundImage(Long placeId, Long timezoneId);
}
