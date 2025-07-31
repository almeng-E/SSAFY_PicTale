package com.pictale.word;

import com.pictale.common.exception.NotFoundException;
import com.pictale.word.domain.Word;
import com.pictale.word.dto.response.WordResponseDto;
import com.pictale.word.repository.WordRepository;
import com.pictale.word.service.WordService;
import com.pictale.wordgroup.domain.WordGroup;
import com.pictale.wordgroup.repository.WordGroupRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static org.assertj.core.api.Assertions.*;

@SpringBootTest
@Transactional
public class WordServiceIntegrationTest {

    @Autowired
    private WordService wordService;

    @Autowired
    private WordRepository wordRepository;

    @Autowired
    private WordGroupRepository wordGroupRepository;

    private WordGroup testGroup;

    @BeforeEach
    void setUp() {
        testGroup = new WordGroup(null, "등장인물");
        wordGroupRepository.save(testGroup);

        wordRepository.save(new Word(null, "임금님", testGroup));
        wordRepository.save(new Word(null, "왕자", testGroup));
    }

    @Test
    @DisplayName("전체 단어 조회에 성공한다")
    void shouldReturnAllWords() {
        List<WordResponseDto> result = wordService.getAllWords();

        assertThat(result).isNotEmpty();
        assertThat(result).extracting("word").contains("임금님", "왕자");
    }

    @Test
    @DisplayName("단어 ID로 정상 조회된다")
    void shouldReturnWordById() {
        Word word = wordRepository.findAll().getFirst();

        WordResponseDto dto = wordService.getWordById(word.getWordId());

        assertThat(dto.getWord()).isEqualTo(word.getWord());
        assertThat(dto.getWordGroup().getWordGroup()).isEqualTo(testGroup.getWordGroup());
    }

    @Test
    @DisplayName("존재하지 않는 단어는 예외를 던진다")
    void shouldThrowExceptionIfWordNotFound() {
        assertThatThrownBy(() -> wordService.getWordById(99999L))
                .isInstanceOf(NotFoundException.class);
    }

    @Test
    @DisplayName("그룹별 단어 조회에 성공한다")
    void shouldReturnWordsByGroupId() {
        List<WordResponseDto> result = wordService.getWordsByGroupId(testGroup.getWordGroupId());

        assertThat(result).hasSize(2);
        assertThat(result).extracting("word").contains("임금님", "왕자");
    }
}
