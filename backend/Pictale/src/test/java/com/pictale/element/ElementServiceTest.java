package com.pictale.element;

import com.pictale.element.domain.Element;
import com.pictale.element.dto.request.ElementCreateRequestDto;
import com.pictale.element.dto.request.ElementDeleteRequestDto;
import com.pictale.element.dto.request.ElementUpdateRequestDto;
import com.pictale.element.dto.response.ElementListResponseDto;
import com.pictale.element.exception.ElementNotFoundException;
import com.pictale.element.repository.ElementRepository;
import com.pictale.element.service.ElementServiceImpl;

import com.pictale.sentence.domain.Sentence;
import com.pictale.sentence.repository.SentenceRepository;

import com.pictale.word.domain.Word;
import com.pictale.word.repository.WordRepository;

import com.pictale.wordgroup.domain.WordGroup;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.BDDMockito.*;

@ExtendWith(MockitoExtension.class)
class ElementServiceTest {

    @InjectMocks
    private ElementServiceImpl elementService;

    @Mock
    private ElementRepository elementRepository;

    @Mock
    private SentenceRepository sentenceRepository;

    @Mock
    private WordRepository wordRepository;

    @Nested
    @DisplayName("문장요소 생성")
    class CreateElementTest {

        @Test
        void createElement_success() {
            // given
            Long sentenceId = 1L;
            Long wordId = 2L;
            Sentence sentence = mock(Sentence.class);
            Word word = mock(Word.class);
            Element element = new Element(sentence, word, 1L);
            ReflectionTestUtils.setField(element, "elementId", 10L);

            given(sentenceRepository.findById(sentenceId)).willReturn(Optional.of(sentence));
            given(wordRepository.findById(wordId)).willReturn(Optional.of(word));
            given(elementRepository.findBySentenceIdOrderByWordSeq(sentenceId)).willReturn(List.of());
            given(elementRepository.save(any(Element.class))).willReturn(element);

            ElementCreateRequestDto dto = new ElementCreateRequestDto();
            ReflectionTestUtils.setField(dto, "sentenceId", sentenceId);
            ReflectionTestUtils.setField(dto, "wordId", wordId);

            // when
            Long savedId = elementService.createElement(dto);

            // then
            assertThat(savedId).isEqualTo(10L);
        }

        @Test
        void createElement_fail_whenSentenceNotFound() {
            ElementCreateRequestDto dto = new ElementCreateRequestDto();
            ReflectionTestUtils.setField(dto, "sentenceId", 1L);
            ReflectionTestUtils.setField(dto, "wordId", 2L);

            given(sentenceRepository.findById(1L)).willReturn(Optional.empty());

            assertThatThrownBy(() -> elementService.createElement(dto))
                    .isInstanceOf(IllegalArgumentException.class)
                    .hasMessageContaining("존재하지 않는 문장");
        }

        @Test
        void createElement_fail_whenWordNotFound() {
            Sentence sentence = mock(Sentence.class);
            given(sentenceRepository.findById(1L)).willReturn(Optional.of(sentence));
            given(wordRepository.findById(2L)).willReturn(Optional.empty());

            ElementCreateRequestDto dto = new ElementCreateRequestDto();
            ReflectionTestUtils.setField(dto, "sentenceId", 1L);
            ReflectionTestUtils.setField(dto, "wordId", 2L);

            assertThatThrownBy(() -> elementService.createElement(dto))
                    .isInstanceOf(IllegalArgumentException.class)
                    .hasMessageContaining("존재하지 않는 단어");
        }
    }

    @Nested
    @DisplayName("문장요소 조회")
    class GetElementTest {

        @Test
        void getElementsBySentenceId_success() {
            Sentence sentence = mock(Sentence.class);
            Word word1 = mock(Word.class);
            Word word2 = mock(Word.class);

            given(word1.getWordId()).willReturn(1L);
            given(word1.getWord()).willReturn("먹다");

            WordGroup wordGroup1 = mock(WordGroup.class);
            given(word1.getWordGroup()).willReturn(wordGroup1);
            given(wordGroup1.getWordGroupId()).willReturn(1L);
            given(wordGroup1.getWordGroup()).willReturn("동사");

            given(word2.getWordId()).willReturn(2L);
            given(word2.getWord()).willReturn("사과");

            WordGroup wordGroup2 = mock(WordGroup.class);
            given(word2.getWordGroup()).willReturn(wordGroup2);
            given(wordGroup2.getWordGroupId()).willReturn(2L);
            given(wordGroup2.getWordGroup()).willReturn("사물");

            Element e1 = new Element(sentence, word1, 1L);
            Element e2 = new Element(sentence, word2, 2L);

            given(elementRepository.findBySentenceIdOrderByWordSeq(1L))
                    .willReturn(List.of(e1, e2));

            // when
            ElementListResponseDto result = elementService.getElementsBySentenceId(1L);

            // then
            assertThat(result.getElements()).hasSize(2);
            assertThat(result.getElements().get(0).getWord().getWord()).isEqualTo("먹다");  // ✅ 변경됨
            assertThat(result.getElements().get(1).getWord().getWord()).isEqualTo("사과");
            assertThat(result.getElements().get(1).getWordSeq()).isEqualTo(2L);
        }
    }

    @Nested
    @DisplayName("문장요소 순서 수정")
    class UpdateElementTest {

        @Test
        void updateElementSeq_success() {
            Sentence sentence = mock(Sentence.class);
            given(sentence.getSentenceId()).willReturn(1L);

            Word word1 = mock(Word.class);
            Word word2 = mock(Word.class);
            Word word3 = mock(Word.class);

            Element e1 = new Element(sentence, word1, 1L);
            Element e2 = new Element(sentence, word2, 2L);
            Element e3 = new Element(sentence, word3, 3L);

            ReflectionTestUtils.setField(e1, "elementId", 1L);
            ReflectionTestUtils.setField(e2, "elementId", 2L);
            ReflectionTestUtils.setField(e3, "elementId", 10L); // 대상

            List<Element> list = new ArrayList<>(List.of(e1, e2, e3));

            given(elementRepository.findById(10L)).willReturn(Optional.of(e3));
            given(elementRepository.findBySentenceIdOrderByWordSeq(1L)).willReturn(list);

            // C를 맨 앞으로 (C, A, B)
            ElementUpdateRequestDto dto = new ElementUpdateRequestDto(10L, 1L);
            elementService.updateElementSeq(dto);
            assertThat(e3.getWordSeq()).isEqualTo(1L);
            assertThat(e1.getWordSeq()).isEqualTo(2L);
            assertThat(e2.getWordSeq()).isEqualTo(3L);

            // C를 두번째로 (A, C, B)
            dto = new ElementUpdateRequestDto(10L, 2L);
            elementService.updateElementSeq(dto);
            assertThat(e1.getWordSeq()).isEqualTo(1L);
            assertThat(e3.getWordSeq()).isEqualTo(2L);
            assertThat(e2.getWordSeq()).isEqualTo(3L);
        }

        @Test
        void updateElementSeq_fail_whenElementNotFound() {
            given(elementRepository.findById(999L)).willReturn(Optional.empty());

            ElementUpdateRequestDto dto = new ElementUpdateRequestDto();
            ReflectionTestUtils.setField(dto, "elementId", 999L);
            ReflectionTestUtils.setField(dto, "wordSeq", 2L);

            assertThatThrownBy(() -> elementService.updateElementSeq(dto))
                    .isInstanceOf(ElementNotFoundException.class)
                    .hasMessageContaining("존재하지 않는 문장 요소");
        }

        @Test
        void updateElementSeq_reordersAllElementsCorrectly() {
            // given
            Sentence sentence = mock(Sentence.class);
            given(sentence.getSentenceId()).willReturn(1L);

            ReflectionTestUtils.setField(sentence, "sentenceId", 1L);

            Word wordA = mock(Word.class);
            Word wordB = mock(Word.class);
            Word wordC = mock(Word.class);

            Element a = new Element(sentence, wordA, 1L);
            Element b = new Element(sentence, wordB, 2L);
            Element c = new Element(sentence, wordC, 3L);
            ReflectionTestUtils.setField(a, "elementId", 1L);
            ReflectionTestUtils.setField(b, "elementId", 2L);
            ReflectionTestUtils.setField(c, "elementId", 3L);

            List<Element> mockList = new ArrayList<>(List.of(a, b, c));

            given(elementRepository.findById(3L)).willReturn(Optional.of(c));
            given(elementRepository.findBySentenceIdOrderByWordSeq(1L)).willReturn(mockList);

            // when: C를 맨 앞으로 이동
            ElementUpdateRequestDto dto = new ElementUpdateRequestDto(3L, 1L);
            elementService.updateElementSeq(dto);

            // then: 순서가 C(1) → A(2) → B(3)
            assertThat(c.getWordSeq()).isEqualTo(1L);
            assertThat(a.getWordSeq()).isEqualTo(2L);
            assertThat(b.getWordSeq()).isEqualTo(3L);
        }

    }

    @Nested
    @DisplayName("문장요소 삭제")
    class DeleteElementTest {

        @Test
        void deleteElement_success() {
            Word word = mock(Word.class);
            Sentence sentence = mock(Sentence.class);
            Element element = new Element(sentence, word, 1L);
            ReflectionTestUtils.setField(element, "elementId", 20L);

            given(elementRepository.findById(20L)).willReturn(Optional.of(element));

            ElementDeleteRequestDto dto = new ElementDeleteRequestDto();
            ReflectionTestUtils.setField(dto, "elementId", 20L);

            // when
            elementService.deleteElement(dto);

            // then
            verify(elementRepository).delete(element);
        }

        @Test
        void deleteElement_fail_whenElementNotFound() {
            given(elementRepository.findById(404L)).willReturn(Optional.empty());

            ElementDeleteRequestDto dto = new ElementDeleteRequestDto();
            ReflectionTestUtils.setField(dto, "elementId", 404L);

            assertThatThrownBy(() -> elementService.deleteElement(dto))
                    .isInstanceOf(ElementNotFoundException.class)
                    .hasMessageContaining("존재하지 않는 문장 요소");
        }
    }
}
