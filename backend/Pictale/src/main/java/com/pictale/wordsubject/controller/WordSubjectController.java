package com.pictale.wordsubject.controller;

import com.pictale.wordsubject.dto.WordSubjectResponseDto;
import com.pictale.wordsubject.service.WordSubjectService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameters;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/words/subjects")
@RequiredArgsConstructor
@Tag(name = "단어-주제 API", description = "주제별 단어 조회 API")
public class WordSubjectController {

    private final WordSubjectService wordSubjectService;

    @GetMapping
    @Operation(
            summary = "주제별 단어 조회",
            description = "subjectId로 해당 주제에 속한 단어들을 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "조회 성공",
                            content = @Content(schema = @Schema(implementation = WordSubjectResponseDto.class))
                    )
            }
    )
    @Parameters({
            @Parameter(name = "subjectId", description = "주제 ID", example = "1", required = true)
    })
    public ResponseEntity<WordSubjectResponseDto> getWordsBySubject(
            @RequestParam Long subjectId
    ) {
        return ResponseEntity.ok(wordSubjectService.getWordsBySubjectId(subjectId));
    }
}
