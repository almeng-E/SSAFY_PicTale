package com.pictale.sentence.controller;

import com.pictale.sentence.dto.request.SentenceCreateRequestDto;
import com.pictale.sentence.dto.request.SentenceDeleteRequestDto;
import com.pictale.sentence.dto.request.SentenceUpdateRequestDto;
import com.pictale.sentence.dto.response.SentenceListResponseDto;
import com.pictale.sentence.service.SentenceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/sentences")
@RequiredArgsConstructor
public class SentenceController {

    private final SentenceService sentenceService;

    // #1. 문장 생성
    @PostMapping
    public ResponseEntity<Long> createSentence(@RequestBody SentenceCreateRequestDto requestDto) {
        Long sentenceId = sentenceService.createSentence(requestDto);
        return ResponseEntity.status(201).body(sentenceId);
    }

    // #2. 문장 조회 (장면별 문장들 가져오기)
    @GetMapping("/{sceneId}")
    public ResponseEntity<SentenceListResponseDto> getSentencesBySceneId(@PathVariable Long sceneId) {
        SentenceListResponseDto responseDto = sentenceService.getSentencesBySceneId(sceneId);
        return ResponseEntity.ok(responseDto);
    }

    // #3. 문장 수정 (순서 변경)
    @PutMapping
    public ResponseEntity<Void> updateSentence(@RequestBody SentenceUpdateRequestDto requestDto) {
        sentenceService.updateSentenceSeq(requestDto);
        return ResponseEntity.ok().build();
    }

    // #4. 문장 삭제
    @DeleteMapping
    public ResponseEntity<Void> deleteSentence(@RequestBody SentenceDeleteRequestDto requestDto) {
        sentenceService.deleteSentence(requestDto);
        return ResponseEntity.ok().build();
    }

}
