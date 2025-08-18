package com.pictale.word.service;

import com.pictale.common.exception.ErrorCode;
import com.pictale.common.exception.NotFoundException;
import com.pictale.word.domain.Word;
import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.word.dto.response.WordDetailsResponseDto;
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
    public List<WordDetailResponseDto> getAllWords(Long userId) {
        List<Word> words = wordRepository.findAll();
        return words.stream()
                .map((Word word) -> toDetailDto(word,userId))
                .toList();
    }

    @Override
    public List<WordDetailResponseDto> getWordsByGroupId(Long groupId, Long userId) {
        List<Word> words = wordRepository.findAllByWordGroup_WordGroupId(groupId);
        return words.stream()
                .map((Word word) -> toDetailDto(word,userId))
                .toList();
    }

    @Override
    public List<WordDetailResponseDto> getWordsBySubjectId(Long subjectId, Long userId) {
        List<Word> words = wordRepository.findAllBySubjectId(subjectId);
        return words.stream()
                .map((Word word) -> toDetailDto(word,userId))
                .toList();
    }

    @Override
    public List<WordDetailResponseDto> getWordsBySubjectAndGroup(Long subjectId, Long groupId, Long userId) {
        List<Word> words = wordRepository
                .findAllBySubjectIdAndGroupId(subjectId, groupId);
        return words.stream()
                .map((Word word) -> toDetailDto(word,userId))
                .toList();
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
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 단어입니다. wordId=" + wordId));

        WordImage image = null;
        if (wordImageId != null) {
            image = wordImageRepository.findById(wordImageId)
                    .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 단어 이미지입니다. wordImageId=" + wordImageId));

            if (!image.getWord().getWordId().equals(wordId)) {
                throw new IllegalArgumentException(
                        "단어 이미지가 해당 단어에 속하지 않습니다. wordId=" + wordId + ", wordImageId=" + wordImageId
                );
            }
        }

        return WordDetailResponseDto.of(word, image);
    }

    @Override
    public WordDetailsResponseDto getWordDetails(Long wordId, Long userId) {
        Word word = wordRepository.findById(wordId)
                .orElseThrow(() -> new NotFoundException(ErrorCode.INVALID_INPUT_VALUE));
        List<WordImage> images = wordImageRepository.findAllByWord_WordIdAndUser_UserIdOrderByWordImageIdAsc(wordId, userId);
        return WordDetailsResponseDto.of(word, images);
    }

    private WordDetailResponseDto toDetailDto(Word word, Long userId) {
        Optional<WordImage> firstImage = wordImageRepository
                .findFirstByWord_WordIdAndUser_UserIdOrderByWordImageIdAsc(word.getWordId(),userId);
        return WordDetailResponseDto.of(word, firstImage.orElse(null));
    }
}
