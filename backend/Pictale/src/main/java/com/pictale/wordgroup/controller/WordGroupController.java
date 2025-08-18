package com.pictale.wordgroup.controller;

import com.pictale.wordgroup.dto.response.WordGroupResponseDto;
import com.pictale.wordgroup.service.WordGroupService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.Parameters;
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
@RequestMapping("/words/groups")
@Tag(name = "단어 그룹 API", description = "단어 그룹 관련 조회 API")
public class WordGroupController {

    private final WordGroupService wordGroupService;

    @GetMapping
    @Operation(
            summary = "전체 단어 그룹 조회",
            description = "등록된 모든 단어 그룹 목록을 조회합니다."
    )
    public ResponseEntity<List<WordGroupResponseDto>> getAllWordGroup() {
        return ResponseEntity.ok(wordGroupService.getAllWordGroup());
    }

    @GetMapping("/{wordGroupId}")
    @Operation(
            summary = "단어 그룹 상세 조회",
            description = "단어 그룹 ID를 이용해 해당 단어 그룹의 상세 정보를 조회합니다."
    )
    @Parameters({
            @Parameter(name = "wordGroupId", description = "조회할 단어 그룹 ID", example = "1", required = true)
    })
    public ResponseEntity<WordGroupResponseDto> getWordGroup(@PathVariable Long wordGroupId) {
        return ResponseEntity.ok(wordGroupService.getWordGroupById(wordGroupId));
    }
}
