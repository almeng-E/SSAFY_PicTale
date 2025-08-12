package com.pictale.place.controller;

import com.pictale.place.dto.response.PlaceResponseDto;
import com.pictale.place.service.PlaceService;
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
@RequestMapping("/places")
@Tag(name = "Place API", description = "장소 관련 API")
public class PlaceController {

    private final PlaceService placeService;

    @GetMapping
    @Operation(
            summary = "장소 목록 조회",
            description = "subjectId가 주어지면 해당 주제에 속한 장소 목록을, 없으면 전체 장소 목록을 반환합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "장소 목록 조회 성공",
                            content = @Content(
                                    mediaType = "application/json",
                                    array = @ArraySchema(schema = @Schema(implementation = PlaceResponseDto.class))
                            )
                    )
            }
    )
    @Parameter(name = "subjectId",description = "주제 ID", example = "1")
    public ResponseEntity<List<PlaceResponseDto>> getPlaces(@RequestParam(required = false) Long subjectId) {
        List<PlaceResponseDto> responseDtos;

        if (subjectId != null) {
            responseDtos = placeService.getPlacesBySubjectId(subjectId);
        } else {
            responseDtos = placeService.getAllPlaces();
        }

        return ResponseEntity.ok(responseDtos);
    }

    @GetMapping("/{placeId}")
    @Operation(
            summary = "장소 단건 조회",
            description = "placeId로 특정 장소 정보를 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "장소 조회 성공",
                            content = @Content(
                                    mediaType = "application/json",
                                    schema = @Schema(implementation = PlaceResponseDto.class)
                            )
                    )
            }
    )
    @Parameter(name = "placeId", description = "장소 ID", example = "1", required = true)
    public ResponseEntity<PlaceResponseDto> getPlace(@PathVariable Long placeId){
        return ResponseEntity.ok(placeService.getPlaceById(placeId));
    }

}
