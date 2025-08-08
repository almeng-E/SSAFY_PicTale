package com.pictale.tale.controller;

import com.pictale.tale.dto.TaleListRequestDto;
import com.pictale.tale.dto.TaleListResponseDto;
import com.pictale.tale.service.TaleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/tales")
@RequiredArgsConstructor
public class TaleController {

    private final TaleService taleService;

    @GetMapping
    public ResponseEntity<?> getAllTales(@ModelAttribute TaleListRequestDto requestDto) {
        List<TaleListResponseDto> tales = taleService.getAllPublishedTales(requestDto);
        return ResponseEntity.ok().body(
                Map.of("tales", tales)
        );
    }
}
