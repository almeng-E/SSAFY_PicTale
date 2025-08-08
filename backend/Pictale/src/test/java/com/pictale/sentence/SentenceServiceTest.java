package com.pictale.sentence;

import com.pictale.element.domain.Element;
import com.pictale.scene.domain.Scene;
import com.pictale.scene.repository.SceneRepository;

import com.pictale.sentence.domain.Sentence;
import com.pictale.sentence.dto.request.SentenceCreateRequestDto;
import com.pictale.sentence.dto.request.SentenceDeleteRequestDto;
import com.pictale.sentence.dto.request.SentenceUpdateRequestDto;
import com.pictale.sentence.dto.response.SentenceListResponseDto;
import com.pictale.sentence.dto.response.SentenceResponseDto;
import com.pictale.sentence.repository.SentenceRepository;
import com.pictale.sentence.service.SentenceServiceImpl;

import com.pictale.word.domain.Word;
import com.pictale.wordgroup.domain.WordGroup;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class SentenceServiceTest {

    @InjectMocks
    private SentenceServiceImpl sentenceService;

    @Mock
    private SentenceRepository sentenceRepository;

    @Mock
    private SceneRepository sceneRepository;

    @Test
    @DisplayName("문장 생성 성공")
    void createSentence() {
        // given
        long sceneId = 1L;
        long maxSeq = 3L;
        SentenceCreateRequestDto requestDto = new SentenceCreateRequestDto(sceneId);

        Scene mockScene = mock(Scene.class);
        when(mockScene.getSceneId()).thenReturn(sceneId);

        Sentence savedSentence = Sentence.of(maxSeq + 1, mockScene);
        ReflectionTestUtils.setField(savedSentence, "sentenceId", 10L);

        when(sceneRepository.findById(sceneId)).thenReturn(Optional.of(mockScene));
        when(sentenceRepository.findMaxSentenceSeqBySceneId(sceneId)).thenReturn(Optional.of(maxSeq));
        when(sentenceRepository.save(any(Sentence.class))).thenReturn(savedSentence);

        // when
        Long result = sentenceService.createSentence(requestDto);

        // then
        assertThat(result).isEqualTo(10L);
        verify(sceneRepository).findById(sceneId);
        verify(sentenceRepository).findMaxSentenceSeqBySceneId(sceneId);
        verify(sentenceRepository).save(any(Sentence.class));
    }

    @Test
    @DisplayName("문장 생성 예외 - 존재하지 않는 sceneId로 문장 생성 시도")
    void createSentence_fail_notFoundScene() {
        // given
        SentenceCreateRequestDto requestDto = new SentenceCreateRequestDto(999L);

        when(sceneRepository.findById(999L)).thenReturn(Optional.empty());

        // when & then
        assertThatThrownBy(() -> sentenceService.createSentence(requestDto))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("존재하지 않는 scene_id입니다.");
    }

    @Test
    @DisplayName("문장 조회 성공")
    void getSentencesBySceneId_success() {
        // given
        Long sceneId = 99L;

        Scene mockScene = mock(Scene.class);

        WordGroup group1 = mock(WordGroup.class);
        when(group1.getWordGroup()).thenReturn("행동");

        Word word1 = mock(Word.class);
        when(word1.getWordId()).thenReturn(1L);
        when(word1.getWord()).thenReturn("먹다");
        when(word1.getWordGroup()).thenReturn(group1);

        Word word2 = mock(Word.class);
        when(word2.getWordId()).thenReturn(2L);
        when(word2.getWord()).thenReturn("웃다");
        when(word2.getWordGroup()).thenReturn(group1);

        Word word3 = mock(Word.class);
        when(word3.getWordId()).thenReturn(3L);
        when(word3.getWord()).thenReturn("가다");
        when(word3.getWordGroup()).thenReturn(group1);

        Sentence s1 = new Sentence();
        ReflectionTestUtils.setField(s1, "sentenceId", 1L);
        ReflectionTestUtils.setField(s1, "sentenceSeq", 1L);
        ReflectionTestUtils.setField(s1, "scene", mockScene);

        Sentence s2 = new Sentence();
        ReflectionTestUtils.setField(s2, "sentenceId", 2L);
        ReflectionTestUtils.setField(s2, "sentenceSeq", 2L);
        ReflectionTestUtils.setField(s2, "scene", mockScene);

        Element e1 = new Element(s1, word1, 1L);
        Element e2 = new Element(s1, word2, 2L);
        Element e3 = new Element(s2, word3, 1L);

        ReflectionTestUtils.setField(s1, "elements", List.of(e1, e2));
        ReflectionTestUtils.setField(s2, "elements", List.of(e3));

        when(sentenceRepository.findByScene_SceneIdOrderBySentenceSeqAsc(sceneId))
                .thenReturn(List.of(s1, s2));

        // when
        SentenceListResponseDto result = sentenceService.getSentencesBySceneId(sceneId);

        // then
        assertThat(result.getSentences()).hasSize(2);

        SentenceResponseDto first = result.getSentences().getFirst();
        assertThat(first.getElements()).hasSize(2);
        assertThat(first.getElements().getFirst().getWord().getWord()).isEqualTo("먹다");

        SentenceResponseDto second = result.getSentences().get(1);
        assertThat(second.getElements().getFirst().getWord().getWord()).isEqualTo("가다");
    }

    @Test
    @DisplayName("문장 조회 - 해당 장면에 문장이 하나도 없는 경우")
    void getSentencesBySceneId_empty() {
        // given
        Long sceneId = 999L;
        when(sentenceRepository.findByScene_SceneIdOrderBySentenceSeqAsc(sceneId))
                .thenReturn(Collections.emptyList());

        // when
        SentenceListResponseDto result = sentenceService.getSentencesBySceneId(sceneId);

        // then
        assertThat(result.getSentences()).isEmpty();
    }

    @Test
    @DisplayName("문장 순서 수정 성공")
    void updateSentenceSeq() {
        // given
        Long sceneId = 1L;

        Scene mockScene = mock(Scene.class);
        when(mockScene.getSceneId()).thenReturn(sceneId);

        Sentence s1 = new Sentence();
        ReflectionTestUtils.setField(s1, "sentenceId", 1L);
        ReflectionTestUtils.setField(s1, "sentenceSeq", 1L);
        ReflectionTestUtils.setField(s1, "scene", mockScene);

        Sentence s2 = new Sentence();
        ReflectionTestUtils.setField(s2, "sentenceId", 2L);
        ReflectionTestUtils.setField(s2, "sentenceSeq", 2L);
        ReflectionTestUtils.setField(s2, "scene", mockScene);

        Sentence s3 = new Sentence();   // 이동 대상
        ReflectionTestUtils.setField(s3, "sentenceId", 3L);
        ReflectionTestUtils.setField(s3, "sentenceSeq", 3L);
        ReflectionTestUtils.setField(s3, "scene", mockScene);

        SentenceUpdateRequestDto requestDto = new SentenceUpdateRequestDto(3L, 1L);

        when(sentenceRepository.findById(3L)).thenReturn(Optional.of(s3));
        when(sentenceRepository.findByScene_SceneIdOrderBySentenceSeqAsc(sceneId))
                .thenReturn(new ArrayList<>(List.of(s1, s2, s3)));

        // when
        sentenceService.updateSentenceSeq(requestDto);

        // then
        assertThat(s3.getSentenceSeq()).isEqualTo(1L);
        assertThat(s1.getSentenceSeq()).isEqualTo(2L);
        assertThat(s2.getSentenceSeq()).isEqualTo(3L);
    }

    @Test
    @DisplayName("문장 순서 수정 예외 - 존재하지 않는 sentenceId로 순서 수정 시도")
    void updateSentenceSeq_fail_notFoundSentence() {
        // given
        SentenceUpdateRequestDto requestDto = new SentenceUpdateRequestDto(999L, 1L);

        when(sentenceRepository.findById(999L)).thenReturn(Optional.empty());

        // when & then
        assertThatThrownBy(() -> sentenceService.updateSentenceSeq(requestDto))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("존재하지 않는 sentence_id입니다.");
    }

    @Test
    @DisplayName("문장 삭제 성공")
    void deleteSentence() {
        // given
        Long sentenceId = 2L;
        SentenceDeleteRequestDto requestDto = new SentenceDeleteRequestDto(sentenceId);

        Sentence mockSentence = mock(Sentence.class);
        when(sentenceRepository.findById(sentenceId)).thenReturn(Optional.of(mockSentence));

        // when
        sentenceService.deleteSentence(requestDto);

        // then
        verify(sentenceRepository).delete(mockSentence);
    }

    @Test
    @DisplayName("문장 삭제 예외 - 존재하지 않는 sentenceId로 삭제 시도")
    void deleteSentence_fail_notFoundSentence() {
        // given
        SentenceDeleteRequestDto requestDto = new SentenceDeleteRequestDto(999L);

        when(sentenceRepository.findById(999L)).thenReturn(Optional.empty());

        // when & then
        assertThatThrownBy(() -> sentenceService.deleteSentence(requestDto))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("존재하지 않는 sentence_id입니다.");
    }
}
