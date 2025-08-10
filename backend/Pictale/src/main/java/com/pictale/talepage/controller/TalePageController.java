package com.pictale.talepage.controller;

import com.pictale.talepage.dto.response.TalePageResponseDto;
import com.pictale.talepage.service.TalePageService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.Parameters;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/tales/pages")
@Tag(name = "그림책 페이지 API", description = "그림책 페이지 단일/전체 조회 관련 API")
public class TalePageController {

    private final TalePageService talePageService;

    @GetMapping("/{taleId}/{sceneSeq}")
    @Operation(
            summary = "그림책 페이지 조회",
            description = "그림책 ID와 장면 순서를 이용하여 해당 페이지를 조회합니다."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "페이지 조회 성공",
                    content = @Content(schema = @Schema(implementation = TalePageResponseDto.class)))
    })
    @Parameters({
            @Parameter(name = "taleId", description = "그림책 ID", example = "1", required = true),
            @Parameter(name = "sceneSeq", description = "장면 순서", example = "2", required = true)
    })
    public ResponseEntity<TalePageResponseDto> getTalePage(
            @PathVariable Long taleId,
            @PathVariable Long sceneSeq) {

        TalePageResponseDto dto = talePageService.getTalePage(taleId, sceneSeq);
        return ResponseEntity.ok(dto);
    }

    @GetMapping("/{taleId}")
    @Operation(
            summary = "그림책 전체 페이지 조회",
            description = "그림책 ID를 이용하여 모든 페이지를 순서대로 조회합니다."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "전체 페이지 조회 성공",
                    content = @Content(schema = @Schema(implementation = TalePageResponseDto.class))),
            @ApiResponse(responseCode = "404", description = "그림책을 찾을 수 없음")
    })
    @Parameter(name = "taleId", description = "그림책 ID", example = "1", required = true)
    public ResponseEntity<List<TalePageResponseDto>> getAllTalePages(
            @PathVariable Long taleId) {

        List<TalePageResponseDto> pages = talePageService.getAllTalePages(taleId);
        return ResponseEntity.ok(pages);
    }

}
