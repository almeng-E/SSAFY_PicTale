package com.pictale.word;

import com.pictale.common.exception.NotFoundException;
import com.pictale.word.domain.Word;
import com.pictale.word.dto.response.WordResponseDto;
import com.pictale.word.repository.WordRepository;
import com.pictale.word.service.WordService;
import com.pictale.word.service.WordServiceImpl;
import com.pictale.wordgroup.domain.WordGroup;
import com.pictale.wordimage.repository.WordImageRepository;
import com.pictale.wordimage.service.WordImageService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

public class WordServiceTest {

    private WordRepository wordRepository;
    private WordService wordService;
    private WordImageRepository wordImageRepository;

    @BeforeEach
    void setUp() {
        wordRepository = mock(WordRepository.class);
        wordService = new WordServiceImpl(wordRepository, wordImageRepository);
    }

    @Test
    @DisplayName("전체 단어 목록을 반환한다")
    void shouldReturnAllWords() {
        WordGroup group1 = new WordGroup(1L, "등장인물");
        WordGroup group2 = new WordGroup(2L, "감정");

        Word word1 = new Word(1L, "임금님", group1);
        Word word2 = new Word(50L, "놀란", group2);

        when(wordRepository.findAll()).thenReturn(List.of(word1, word2));

        List<WordResponseDto> result = wordService.getAllWords();

        assertThat(result).hasSize(2);
        assertThat(result.get(0).getWord()).isEqualTo("임금님");
        assertThat(result.get(1).getWord()).isEqualTo("놀란");
    }

    @Test
    @DisplayName("단어 ID로 조회 시 정상적으로 반환한다")
    void shouldReturnWordById() {
        WordGroup group = new WordGroup(1L, "등장인물");
        Word word = new Word(1L, "임금님", group);

        when(wordRepository.findById(1L)).thenReturn(Optional.of(word));

        WordResponseDto result = wordService.getWordById(1L);

        assertThat(result.getWord()).isEqualTo("임금님");
        assertThat(result.getWordGroup().getWordGroup()).isEqualTo("등장인물");
    }

    @Test
    @DisplayName("존재하지 않는 단어 ID로 조회 시 예외를 던진다")
    void shouldThrowExceptionWhenWordNotFoundById() {
        when(wordRepository.findById(999L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> wordService.getWordById(999L))
                .isInstanceOf(NotFoundException.class)
                .hasMessageContaining("잘못된");
    }

    @Test
    @DisplayName("그룹 ID로 단어 목록을 조회한다")
    void shouldReturnWordsByGroupId() {
        WordGroup group = new WordGroup(1L, "등장인물");
        Word word1 = new Word(1L, "임금님", group);
        Word word2 = new Word(2L, "왕자", group);

        when(wordRepository.findAllByWordGroup_WordGroupId(1L)).thenReturn(List.of(word1, word2));

        List<WordResponseDto> result = wordService.getWordsByGroupId(1L);

        assertThat(result).hasSize(2);
        assertThat(result.getFirst().getWordGroup().getWordGroup()).isEqualTo("등장인물");
    }
}
