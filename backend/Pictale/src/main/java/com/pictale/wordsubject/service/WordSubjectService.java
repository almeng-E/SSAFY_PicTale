package com.pictale.wordsubject.service;

import com.pictale.wordsubject.dto.WordSubjectResponseDto;

public interface WordSubjectService {
    WordSubjectResponseDto getWordsBySubjectId(Long subjectId);
}
