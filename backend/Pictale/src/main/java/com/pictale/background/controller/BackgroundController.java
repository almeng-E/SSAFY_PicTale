package com.pictale.background.controller;

import com.pictale.background.dto.response.BackgroundResponseDto;
import com.pictale.background.service.BackgroundService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/backgrounds")
public class BackgroundController {

    private final BackgroundService backgroundService;

    @GetMapping
    public ResponseEntity<BackgroundResponseDto> getBackgroundImage(
            @RequestParam(name = "placeId") Long placeId,
            @RequestParam(name = "timeId", required = false) Long timezoneId
    ) {
        BackgroundResponseDto response = backgroundService.getBackgroundImage(placeId, timezoneId);
        return ResponseEntity.ok(response);
    }

}


