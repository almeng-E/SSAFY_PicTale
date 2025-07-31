package com.pictale.word.service;

import com.pictale.word.dto.response.WordResponseDto;

import java.util.List;

public interface WordService {
    List<WordResponseDto> getAllWords();
    WordResponseDto getWordById(Long id);
    List<WordResponseDto> getWordsByGroupId(Long groupId);
}
