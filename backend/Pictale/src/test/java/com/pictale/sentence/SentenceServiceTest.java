package com.pictale.sentence;

import com.pictale.scene.domain.Scene;
import com.pictale.scene.repository.SceneRepository;

import com.pictale.sentence.domain.Sentence;
import com.pictale.sentence.dto.request.SentenceCreateRequestDto;
import com.pictale.sentence.dto.request.SentenceDeleteRequestDto;
import com.pictale.sentence.dto.request.SentenceUpdateRequestDto;
import com.pictale.sentence.repository.SentenceRepository;
import com.pictale.sentence.service.SentenceServiceImpl;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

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
    @DisplayName("문장 순서 수정 성공")
    void updateSentenceSeq() {
        // given
        Long sentenceId = 1L;
        Long newSeq = 5L;
        SentenceUpdateRequestDto requestDto = new SentenceUpdateRequestDto(sentenceId, newSeq);

        Sentence mockSentence = mock(Sentence.class);
        when(sentenceRepository.findById(sentenceId)).thenReturn(Optional.of(mockSentence));

        // when
        sentenceService.updateSentenceSeq(requestDto);

        // then
        verify(mockSentence).updateSentenceSeq(newSeq);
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
