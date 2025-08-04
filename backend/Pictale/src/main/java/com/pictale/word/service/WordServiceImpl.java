package com.pictale.word.service;

import com.pictale.common.exception.ErrorCode;
import com.pictale.common.exception.NotFoundException;
import com.pictale.word.domain.Word;
import com.pictale.word.dto.response.WordResponseDto;
import com.pictale.word.repository.WordRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class WordServiceImpl implements WordService{
    private final WordRepository wordRepository;

    @Override
    public List<WordResponseDto> getAllWords() {
        final List<Word> words = wordRepository.findAll();
        return words.stream()
                .map(WordResponseDto::of)
                .toList();
    }

    @Override
    public WordResponseDto getWordById(Long id) {
        Word word = wordRepository.findById(id)
                .orElseThrow(() -> new NotFoundException(ErrorCode.INVALID_INPUT_VALUE));
        return WordResponseDto.of(word);
    }

    @Override
    public List<WordResponseDto> getWordsByGroupId(Long groupId) {
        final List<Word> words = wordRepository.findAllByWordGroup_WordGroupId(groupId);
        return words.stream()
                .map(WordResponseDto::of)
                .toList();
    }

}
