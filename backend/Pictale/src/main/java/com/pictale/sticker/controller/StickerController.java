package com.pictale.sticker.controller;

import com.pictale.sticker.dto.response.GetStickersResponseDto;
import com.pictale.sticker.service.StickerService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@AllArgsConstructor
@RequestMapping("/stickers")
public class StickerController {
    private final StickerService stickerService;

    @GetMapping
    public ResponseEntity<List<GetStickersResponseDto>> getStickers(){

        return ResponseEntity.ok(stickerService.getStickers());
    }
}
