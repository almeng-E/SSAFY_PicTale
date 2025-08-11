package com.pictale.sentence.controller;

import com.pictale.sentence.dto.request.SentenceCreateRequestDto;
import com.pictale.sentence.dto.request.SentenceDeleteRequestDto;
import com.pictale.sentence.dto.request.SentenceUpdateRequestDto;
import com.pictale.sentence.dto.response.SentenceListResponseDto;
import com.pictale.sentence.service.SentenceService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/sentences")
@RequiredArgsConstructor
@Tag(name = "Sentence API", description = "문장 관련 API")
public class SentenceController {

    private final SentenceService sentenceService;

    // #1. 문장 생성
    @PostMapping
    @Operation(
            summary = "문장 생성",
            description = "새로운 문장을 생성합니다.",
            responses = {
                    @ApiResponse(responseCode = "201", description = "문장 생성 성공")
            }
    )
    public ResponseEntity<Long> createSentence(@RequestBody SentenceCreateRequestDto requestDto) {
        Long sentenceId = sentenceService.createSentence(requestDto);
        return ResponseEntity.status(201).body(sentenceId);
    }

    // #2. 문장 조회 (장면별 문장들 가져오기)
    @GetMapping("/{sceneId}")
    @Operation(
            summary = "문장 조회",
            description = "장면 ID를 이용해 해당 장면의 모든 문장을 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "문장 조회 성공",
                            content = @Content(schema = @Schema(implementation = SentenceListResponseDto.class))
                    )
            }
    )
    @Parameter(name = "sceneId", description = "조회할 장면 ID", example = "1", required = true)
    public ResponseEntity<SentenceListResponseDto> getSentencesBySceneId(@PathVariable Long sceneId) {
        SentenceListResponseDto responseDto = sentenceService.getSentencesBySceneId(sceneId);
        return ResponseEntity.ok(responseDto);
    }

    // #3. 문장 수정 (순서 변경)
    @PutMapping
    @Operation(
            summary = "문장 순서 변경",
            description = "문장의 순서를 변경합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "문장 순서 변경 성공")
            }
    )
    public ResponseEntity<Void> updateSentence(@RequestBody SentenceUpdateRequestDto requestDto) {
        sentenceService.updateSentenceSeq(requestDto);
        return ResponseEntity.ok().build();
    }

    // #4. 문장 삭제
    @DeleteMapping
    @Operation(
            summary = "문장 삭제",
            description = "문장을 삭제합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "문장 삭제 성공")
            }
    )
    public ResponseEntity<Void> deleteSentence(@RequestBody SentenceDeleteRequestDto requestDto) {
        sentenceService.deleteSentence(requestDto);
        return ResponseEntity.ok().build();
    }

}
