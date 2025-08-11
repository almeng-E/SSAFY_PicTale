package com.pictale.wordgroup;

import com.pictale.common.exception.ErrorCode;
import com.pictale.common.exception.NotFoundException;
import com.pictale.wordgroup.domain.WordGroup;
import com.pictale.wordgroup.dto.response.WordGroupResponseDto;
import com.pictale.wordgroup.repository.WordGroupRepository;
import com.pictale.wordgroup.service.WordGroupServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

class WordGroupServiceTest {

    private WordGroupRepository wordGroupRepository;
    private WordGroupServiceImpl wordGroupService;

    @BeforeEach
    void setUp() {
        wordGroupRepository = mock(WordGroupRepository.class);
        wordGroupService = new WordGroupServiceImpl(wordGroupRepository);
    }

    @Test
    @DisplayName("전체 단어 그룹을 조회한다.")
    void getAllWordGroup() {
        // given
        List<WordGroup> wordGroups = List.of(
                new WordGroup(1L, "등장인물"),
                new WordGroup(2L, "감정")
        );
        when(wordGroupRepository.findAll()).thenReturn(wordGroups);

        // when
        List<WordGroupResponseDto> result = wordGroupService.getAllWordGroup();

        // then
        assertThat(result).hasSize(2);
        assertThat(result.getFirst().getWordGroup()).isEqualTo("등장인물");
        verify(wordGroupRepository).findAll();
    }

    @Test
    @DisplayName("ID로 단일 단어 그룹을 조회한다.")
    void getWordGroupById_success() {
        // given
        WordGroup wordGroup = new WordGroup(2L, "감정");
        when(wordGroupRepository.findById(2L)).thenReturn(Optional.of(wordGroup));

        // when
        WordGroupResponseDto result = wordGroupService.getWordGroupById(2L);

        // then
        assertThat(result.getWordGroupId()).isEqualTo(2L);
        assertThat(result.getWordGroup()).isEqualTo("감정");
        verify(wordGroupRepository).findById(2L);
    }

    @Test
    @DisplayName("존재하지 않는 ID로 조회 시 NotFoundException을 던진다.")
    void getWordGroupById_notFound() {
        // given
        Long invalidId = 999L;
        when(wordGroupRepository.findById(invalidId)).thenReturn(Optional.empty());

        // when & then
        assertThatThrownBy(() -> wordGroupService.getWordGroupById(invalidId))
                .isInstanceOf(NotFoundException.class)
                .hasMessageContaining(ErrorCode.INVALID_INPUT_VALUE.getMessage());

        verify(wordGroupRepository).findById(invalidId);
    }
}
