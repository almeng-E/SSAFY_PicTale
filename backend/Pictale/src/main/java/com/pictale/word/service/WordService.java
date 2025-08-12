package com.pictale.word.service;

import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.word.dto.response.WordDetailsResponseDto;
import com.pictale.word.dto.response.WordResponseDto;
import jakarta.annotation.Nullable;

import java.util.List;


public interface WordService {
    List<WordDetailResponseDto> getAllWords(Long userId);
    WordResponseDto getWordById(Long id);
    List<WordDetailResponseDto> getWordsByGroupId(Long groupId, Long userId);
    WordDetailResponseDto getWordDetail(Long wordId,@Nullable Long wordImageId);
    WordDetailsResponseDto getWordDetails(Long wordId, Long userId);
    List<WordDetailResponseDto> getWordsBySubjectId(Long subjectId, Long userId);
    List<WordDetailResponseDto> getWordsBySubjectAndGroup(Long subjectId, Long groupId, Long userId);

}
