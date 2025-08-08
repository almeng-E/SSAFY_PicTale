package com.pictale.sticker.controller;

import com.pictale.sticker.service.StickerService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@AllArgsConstructor
@RequestMapping("/stickers")
public class StickerController {
    private final StickerService stickerService;

    @GetMapping
    public ResponseEntity<?> getStickers(){

        return ResponseEntity.ok(stickerService.getStickers());
    }
}
