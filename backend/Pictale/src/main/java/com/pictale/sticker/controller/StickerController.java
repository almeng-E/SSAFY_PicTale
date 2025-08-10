package com.pictale.sticker.controller;

import com.pictale.sticker.dto.response.GetStickersResponseDto;
import com.pictale.sticker.service.StickerService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@AllArgsConstructor
@RequestMapping("/stickers")
@Tag(name = "Sticker API", description = "스티커 관련 API")
public class StickerController {
    private final StickerService stickerService;

    @GetMapping
    @Operation(
            summary = "스티커 목록 조회",
            description = "등록된 모든 스티커 목록을 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "스티커 목록 조회 성공"
                    )
            }
    )
    public ResponseEntity<List<GetStickersResponseDto>> getStickers(){

        return ResponseEntity.ok(stickerService.getStickers());
    }
}
