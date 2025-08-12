package com.pictale.background.controller;

import com.pictale.background.dto.response.BackgroundResponseDto;
import com.pictale.background.service.BackgroundService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.Parameters;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/backgrounds")
@Tag(name = "Background API", description = "배경 정보 API")
public class BackgroundController {

    private final BackgroundService backgroundService;

    @GetMapping
    @Operation(summary = "배경 정보 조회", description = "장소와 시간대를 이용하여 배경정보를 가져옵니다.")
    @ApiResponse(
            responseCode = "200",
            description = "성공",
            content = @Content(schema = @Schema(implementation = BackgroundResponseDto.class))
    )
    @Parameters({
            @Parameter(name = "placeId", description = "장소 ID", example = "1", required = true),
            @Parameter(name = "timeId", description = "시간대 ID (선택값)", example = "2")
    })
    public ResponseEntity<BackgroundResponseDto> getBackgroundImage(
            @RequestParam(name = "placeId") Long placeId,
            @RequestParam(name = "timeId", required = false) Long timezoneId
    ) {
        BackgroundResponseDto response = backgroundService.getBackgroundImage(placeId, timezoneId);
        return ResponseEntity.ok(response);
    }

}


