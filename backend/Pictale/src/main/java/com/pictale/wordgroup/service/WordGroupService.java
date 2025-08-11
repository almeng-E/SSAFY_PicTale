package com.pictale.wordgroup.service;

import com.pictale.wordgroup.dto.response.WordGroupResponseDto;

import java.util.List;

public interface WordGroupService {
    List<WordGroupResponseDto> getAllWordGroup();
    WordGroupResponseDto getWordGroupById(Long id);
}
