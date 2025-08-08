package com.pictale.wordsubject.controller;

import com.pictale.wordsubject.dto.WordSubjectResponseDto;
import com.pictale.wordsubject.service.WordSubjectService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/words/subjects")
@RequiredArgsConstructor
public class WordSubjectController {

    private final WordSubjectService wordSubjectService;

    @GetMapping
    public ResponseEntity<WordSubjectResponseDto> getWordsBySubject(@RequestParam Long subjectId) {
        return ResponseEntity.ok(wordSubjectService.getWordsBySubjectId(subjectId));
    }
}
