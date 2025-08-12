package com.pictale.timezone.controller;

import com.pictale.timezone.dto.response.TimezoneResponseDto;
import com.pictale.timezone.service.TimezoneServiceImpl;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/timezones")
@Tag(name = "Timezone API", description = "시간대 관련 API")
public class TimezoneController {

    private final TimezoneServiceImpl timezoneServiceImpl;

    @GetMapping
    @Operation(
            summary = "시간대 목록 조회",
            description = "등록된 모든 시간대를 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "시간대 목록 조회 성공",
                            content = @Content(
                                    mediaType = "application/json",
                                    array = @ArraySchema(schema = @Schema(implementation = TimezoneResponseDto.class))
                            )
                    )
            }
    )
    public ResponseEntity<List<TimezoneResponseDto>> getAllTimezones() {
        return ResponseEntity.ok(timezoneServiceImpl.getAllTimezones());
    }

    @GetMapping("/{timezoneId}")
    @Operation(
            summary = "시간대 단건 조회",
            description = "시간대 ID로 특정 시간대 정보를 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "시간대 조회 성공",
                            content = @Content(
                                    mediaType = "application/json",
                                    schema = @Schema(implementation = TimezoneResponseDto.class)
                            )
                    )
            }
    )
    @Parameter(name = "timezoneId", description = "시간대 ID", example = "1", required = true)
    public ResponseEntity<TimezoneResponseDto> getTimezone(@PathVariable Long timezoneId) {
        return ResponseEntity.ok(timezoneServiceImpl.getTimezoneById(timezoneId));
    }
}
