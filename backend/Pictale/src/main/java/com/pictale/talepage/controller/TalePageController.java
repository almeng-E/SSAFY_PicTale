package com.pictale.talepage.controller;

import com.pictale.talepage.dto.response.TalePageResponseDto;
import com.pictale.talepage.service.TalePageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/tales/pages")
public class TalePageController {

    private final TalePageService talePageService;

    @GetMapping("/{taleId}/{sceneSeq}")
    public ResponseEntity<TalePageResponseDto> getTalePage(
            @PathVariable Long taleId,
            @PathVariable Long sceneSeq) {

        TalePageResponseDto dto = talePageService.getTalePage(taleId, sceneSeq);
        return ResponseEntity.ok(dto);
    }

    @GetMapping("/{taleId}")
    public ResponseEntity<List<TalePageResponseDto>> getAllTalePages(
            @PathVariable Long taleId) {

        List<TalePageResponseDto> pages = talePageService.getAllTalePages(taleId);
        return ResponseEntity.ok(pages);
    }

}
