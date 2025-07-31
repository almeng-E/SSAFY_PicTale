package com.pictale.word.controller;

import com.pictale.word.dto.response.WordResponseDto;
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

    @GetMapping
    public ResponseEntity<List<WordResponseDto>> getWords(@RequestParam(required = false) Long wordGroupId){
        List<WordResponseDto> responseDtos;

        if(wordGroupId != null){
            responseDtos = wordService.getWordsByGroupId(wordGroupId);
        }else{
            responseDtos = wordService.getAllWords();
        }

        return ResponseEntity.ok(responseDtos);
    }

    @GetMapping("/{wordId}")
    public ResponseEntity<WordResponseDto> getWord(@PathVariable Long wordId){
        return ResponseEntity.ok(wordService.getWordById(wordId));
    }
}
