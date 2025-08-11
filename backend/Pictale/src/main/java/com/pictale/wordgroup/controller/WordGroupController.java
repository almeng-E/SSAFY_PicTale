package com.pictale.wordgroup.controller;

import com.pictale.wordgroup.dto.WordGroupResponseDto;
import com.pictale.wordgroup.service.WordGroupService;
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
public class WordGroupController {

    private final WordGroupService wordGroupService;

    @GetMapping
    public ResponseEntity<List<WordGroupResponseDto>> getAllWordGroup() {
        return ResponseEntity.ok(wordGroupService.getAllWordGroup());
    }

    @GetMapping("/{wordGroupId}")
    public ResponseEntity<WordGroupResponseDto> getWordGroup(@PathVariable Long wordGroupId) {
        return ResponseEntity.ok(wordGroupService.getWordGroupById(wordGroupId));
    }
}
