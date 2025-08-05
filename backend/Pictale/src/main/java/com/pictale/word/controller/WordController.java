package com.pictale.word.controller;

import com.pictale.word.dto.response.WordDetailListResponseDto;
import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.word.service.WordService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/words")
public class WordController {

    private final WordService wordService;

    // subjectId, wordGroupId, 없으면 모두 조회
    @GetMapping
    public ResponseEntity<WordDetailListResponseDto> getWords(
            @RequestParam(required = false) Long subjectId,
            @RequestParam(required = false) Long wordGroupId) {

        WordDetailListResponseDto list;
        if (subjectId != null && wordGroupId != null) {
            // 둘 다 있으면 동시 필터링
            list = wordService.getWordsBySubjectAndGroup(subjectId, wordGroupId);
        } else if (subjectId != null) {
            list = wordService.getWordsBySubjectId(subjectId);
        } else if (wordGroupId != null) {
            list = wordService.getWordsByGroupId(wordGroupId);
        } else {
            list = wordService.getAllWords();
        }

        return ResponseEntity.ok(list);
    }

    @GetMapping("/{wordId}")
    public ResponseEntity<WordDetailResponseDto> getWordDetail(
            @PathVariable Long wordId,
            @RequestParam(required = false) Long wordImageId) {
        return ResponseEntity.ok(
                wordService.getWordDetail(wordId, wordImageId)
        );
    }
}
