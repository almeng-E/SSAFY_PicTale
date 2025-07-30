package com.pictale.wordgroup.service;


import com.pictale.common.exception.ErrorCode;
import com.pictale.common.exception.NotFoundException;
import com.pictale.wordgroup.domain.WordGroup;
import com.pictale.wordgroup.dto.WordGroupResponseDto;
import com.pictale.wordgroup.repository.WordGroupRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class WordGroupServiceImpl implements WordGroupService{

    private final WordGroupRepository wordGroupRepository;
    @Override
    @Transactional
    public List<WordGroupResponseDto> getAllWordGroup() {
        final List<WordGroup> wordGroups = wordGroupRepository.findAll();
        return wordGroups.stream()
                .map(WordGroupResponseDto::of)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public WordGroupResponseDto getWordGroupById(Long id) {
        WordGroup wordGroup = wordGroupRepository.findById(id)
                .orElseThrow(() -> new NotFoundException(ErrorCode.INVALID_INPUT_VALUE));
        return WordGroupResponseDto.of(wordGroup);
    }
}
