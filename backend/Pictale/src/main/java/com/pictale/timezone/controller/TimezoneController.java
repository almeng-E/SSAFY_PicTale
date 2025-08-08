package com.pictale.timezone.controller;

import com.pictale.timezone.dto.TimezoneResponseDto;
import com.pictale.timezone.service.TimezoneServiceImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/timezones")
public class TimezoneController {

    private final TimezoneServiceImpl timezoneServiceImpl;

    @GetMapping
    public ResponseEntity<List<TimezoneResponseDto>> getAllTimezones() {
        return ResponseEntity.ok(timezoneServiceImpl.getAllTimezones());
    }

    @GetMapping("/{timezoneId}")
    public ResponseEntity<TimezoneResponseDto> getTimezone(@PathVariable Long timezoneId) {
        return ResponseEntity.ok(timezoneServiceImpl.getTimezoneById(timezoneId));
    }
}
