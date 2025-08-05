package com.pictale.word.service;

import com.pictale.word.dto.response.WordDetailListResponseDto;
import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.word.dto.response.WordResponseDto;
import jakarta.annotation.Nullable;

import java.util.List;

public interface WordService {
    WordDetailListResponseDto getAllWords();
    WordResponseDto getWordById(Long id);
    WordDetailListResponseDto getWordsByGroupId(Long groupId);
    WordDetailResponseDto getWordDetail(Long wordId,@Nullable Long wordImageId);
    WordDetailListResponseDto getWordsBySubjectId(Long subjectId);
    WordDetailListResponseDto getWordsBySubjectAndGroup(Long subjectId, Long groupId);

}
