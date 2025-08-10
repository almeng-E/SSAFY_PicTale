package com.pictale.word.controller;

import com.pictale.user.repository.UserRepository;
import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.word.dto.response.WordDetailsResponseDto;
import com.pictale.word.service.WordService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.Parameters;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/words")
@Tag(name = "단어 API", description = "단어 조회 관련 API")
public class WordController {

    private final WordService wordService;
    private final UserRepository  userRepository;

    // subjectId, wordGroupId, 없으면 모두 조회
    @GetMapping
    @Operation(
            summary = "단어 목록 조회",
            description = "subjectId(주제 ID)와 wordGroupId(단어 그룹 ID)로 필터링하여 단어 목록을 조회합니다. 둘 다 없으면 모든 단어를 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "단어 목록 조회 성공",
                            content = @Content(array = @ArraySchema(schema = @Schema(implementation = WordDetailResponseDto.class)))
                    )
            }
    )
    @Parameters({
            @Parameter(name = "subjectId", description = "주제 ID (선택값)", example = "1"),
            @Parameter(name = "wordGroupId", description = "단어 그룹 ID (선택값)", example = "2")
    })
    public ResponseEntity<List<WordDetailResponseDto>> getWords(
            @RequestParam(required = false) Long subjectId,
            @RequestParam(required = false) Long wordGroupId,
            @AuthenticationPrincipal UserDetails userDetails) {

        Long userId = userRepository.findByEmail(userDetails.getUsername()).get().getUserId();

        List<WordDetailResponseDto> list;
        if (subjectId != null && wordGroupId != null) {
            // 둘 다 있으면 동시 필터링
            list = wordService.getWordsBySubjectAndGroup(subjectId, wordGroupId, userId);
        } else if (subjectId != null) {
            list = wordService.getWordsBySubjectId(subjectId, userId);
        } else if (wordGroupId != null) {
            list = wordService.getWordsByGroupId(wordGroupId, userId);
        } else {
            list = wordService.getAllWords(userId);
        }

        return ResponseEntity.ok(list);
    }

    @GetMapping("/{wordId}")
    @Operation(
            summary = "단어 상세 조회",
            description = "단어 ID로 단어 상세 정보를 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "단어 상세 조회 성공",
                            content = @Content(schema = @Schema(implementation = WordDetailsResponseDto.class))
                    )
            }
    )
    @Parameters({
            @Parameter(name = "wordId", description = "조회할 단어 ID", example = "10", required = true)
    })
    public ResponseEntity<WordDetailsResponseDto> getWordDetail(
            @PathVariable Long wordId,
            @AuthenticationPrincipal UserDetails userDetails) {

        Long userId = userRepository.findByEmail(userDetails.getUsername()).get().getUserId();
        return ResponseEntity.ok(
                wordService.getWordDetails(wordId, userId)
        );
    }
}
