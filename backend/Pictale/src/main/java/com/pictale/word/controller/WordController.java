package com.pictale.word.controller;

import com.pictale.user.repository.UserRepository;
import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.word.dto.response.WordDetailsResponseDto;
import com.pictale.word.service.WordService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/words")
public class WordController {

    private final WordService wordService;
    private final UserRepository  userRepository;

    // subjectId, wordGroupId, 없으면 모두 조회
    @GetMapping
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
    public ResponseEntity<WordDetailsResponseDto> getWordDetail(
            @PathVariable Long wordId,
            @AuthenticationPrincipal UserDetails userDetails) {

        Long userId = userRepository.findByEmail(userDetails.getUsername()).get().getUserId();
        return ResponseEntity.ok(
                wordService.getWordDetails(wordId, userId)
        );
    }
}
