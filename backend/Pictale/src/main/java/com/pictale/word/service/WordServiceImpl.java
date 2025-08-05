package com.pictale.word.service;

import com.pictale.common.exception.ErrorCode;
import com.pictale.common.exception.NotFoundException;
import com.pictale.word.domain.Word;
import com.pictale.word.dto.response.WordDetailListResponseDto;
import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.word.dto.response.WordResponseDto;
import com.pictale.word.repository.WordRepository;
import com.pictale.wordimage.domain.WordImage;
import com.pictale.wordimage.repository.WordImageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jakarta.annotation.Nullable;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class WordServiceImpl implements WordService {

    private final WordRepository wordRepository;
    private final WordImageRepository wordImageRepository;

    @Override
    public WordDetailListResponseDto getAllWords() {
        List<Word> words = wordRepository.findAll();
        return WordDetailListResponseDto.of(words.stream()
                .map(this::toDetailDto)
                .toList());
    }

    @Override
    public WordDetailListResponseDto getWordsByGroupId(Long groupId) {
        List<Word> words = wordRepository.findAllByWordGroup_WordGroupId(groupId);
        return WordDetailListResponseDto.of(words.stream()
                .map(this::toDetailDto)
                .toList());
    }

    @Override
    public WordDetailListResponseDto getWordsBySubjectId(Long subjectId) {
        List<Word> words = wordRepository.findAllBySubject_SubjectId(subjectId);
        return WordDetailListResponseDto.of(words.stream()
                .map(this::toDetailDto)
                .toList());
    }

    @Override
    public WordDetailListResponseDto getWordsBySubjectAndGroup(Long subjectId, Long groupId) {
        List<Word> words = wordRepository
                .findAllBySubject_SubjectIdAndWordGroup_WordGroupId(subjectId, groupId);
        return WordDetailListResponseDto.of(words.stream()
                .map(this::toDetailDto)
                .toList());
    }
    @Override
    public WordResponseDto getWordById(Long id) {
        Word word = wordRepository.findById(id)
                .orElseThrow(() -> new NotFoundException(ErrorCode.INVALID_INPUT_VALUE));
        return WordResponseDto.of(word);
    }

    @Override
    public WordDetailResponseDto getWordDetail(Long wordId, @Nullable Long wordImageId) {
        Word word = wordRepository.findById(wordId)
                .orElseThrow(() -> new NotFoundException(ErrorCode.INVALID_INPUT_VALUE));
        WordImage image = null;
        if (wordImageId != null) {
            image = wordImageRepository.findById(wordImageId)
                    .orElseThrow(() -> new NotFoundException(ErrorCode.INVALID_INPUT_VALUE));
        }
        return WordDetailResponseDto.of(word, image);
    }

    private WordDetailResponseDto toDetailDto(Word word) {
        Optional<WordImage> firstImage = wordImageRepository
                .findFirstByWord_WordIdOrderByIdxAsc(word.getWordId());
        return WordDetailResponseDto.of(word, firstImage.orElse(null));
    }
}
