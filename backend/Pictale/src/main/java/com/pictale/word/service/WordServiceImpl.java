package com.pictale.word.service;

import com.pictale.common.exception.ErrorCode;
import com.pictale.common.exception.NotFoundException;
import com.pictale.word.domain.Word;
import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.word.dto.response.WordResponseDto;
import com.pictale.word.repository.WordRepository;
import com.pictale.wordimage.domain.WordImage;
import com.pictale.wordimage.repository.WordImageRepository;
import jakarta.annotation.Nullable;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class WordServiceImpl implements WordService{
    private final WordRepository wordRepository;
    private final WordImageRepository wordImageRepository;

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

    @Override
    public WordDetailResponseDto getWordDetail(Long wordId, @Nullable Long wordImageId) {
        Word word = wordRepository.findById(wordId)
                .orElseThrow(() -> new NotFoundException(ErrorCode.INVALID_INPUT_VALUE));
        if(wordImageId == null)
            return WordDetailResponseDto.of(word, null);
        Optional<WordImage> wordImage = wordImageRepository.findById(wordImageId);
        return WordDetailResponseDto.of(word, wordImage.get());
    }


}
