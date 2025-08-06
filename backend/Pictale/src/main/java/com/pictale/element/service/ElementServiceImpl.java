package com.pictale.element.service;

import com.pictale.element.domain.Element;
import com.pictale.element.dto.request.ElementCreateRequestDto;
import com.pictale.element.dto.request.ElementDeleteRequestDto;
import com.pictale.element.dto.request.ElementUpdateRequestDto;
import com.pictale.element.dto.response.ElementListResponseDto;
import com.pictale.element.dto.response.ElementResponseDto;
import com.pictale.element.exception.ElementNotFoundException;
import com.pictale.element.repository.ElementRepository;

import com.pictale.sentence.domain.Sentence;
import com.pictale.sentence.repository.SentenceRepository;

import com.pictale.word.domain.Word;
import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.word.repository.WordRepository;

import com.pictale.wordimage.domain.WordImage;
import com.pictale.wordimage.repository.WordImageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
public class ElementServiceImpl implements ElementService {

    private final ElementRepository elementRepository;
    private final SentenceRepository sentenceRepository;
    private final WordRepository wordRepository;

    // #1. 문장요소 생성하기
    @Override
    public Long createElement(ElementCreateRequestDto requestDto) {
        Sentence sentence = sentenceRepository.findById(requestDto.getSentenceId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 문장입니다."));

        Word word = wordRepository.findById(requestDto.getWordId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 단어입니다."));

        // 현재 문장에 등록된 요소 개수 → 다음 word_seq 결정
        Long nextSeq = elementRepository.findBySentenceIdOrderByWordSeq(requestDto.getSentenceId())
                .stream()
                .mapToLong(Element::getWordSeq)
                .max()
                .orElse(0L) + 1;

        Element element = new Element(sentence, word, nextSeq);
        return elementRepository.save(element).getElementId();
    }

    // #2. 문장요소 조회하기 (가져오기)
    @Override
    @Transactional(readOnly = true)
    public ElementListResponseDto getElementsBySentenceId(Long sentenceId) {
        List<Element> elements = elementRepository.findBySentenceIdOrderByWordSeq(sentenceId);

        List<ElementResponseDto> result = elements.stream()
                .map(e -> {
                    Word word = e.getWord();
                    WordImage wordImage = e.getWordImage();
                    WordDetailResponseDto wordDto = WordDetailResponseDto.of(word, wordImage);
                    return new ElementResponseDto(wordDto, e.getWordSeq());
                })
                .toList();

        return new ElementListResponseDto(result);
    }

    // #3. 문장요소 순서 수정하기
    @Override
    public void updateElementSeq(ElementUpdateRequestDto requestDto) {
        // 1. 수정 대상 요소 조회
        Element targetElement = elementRepository.findById(requestDto.getElementId())
                .orElseThrow(ElementNotFoundException::new);

        // 2. 대상 요소의 문장 ID로 같은 문장의 모든 요소 조회 (순서대로)
        List<Element> elements = elementRepository.findBySentenceIdOrderByWordSeq(
                targetElement.getSentence().getSentenceId());

        // 3. 리스트에서 대상 요소 제거
        elements.removeIf(e -> e.getElementId().equals(targetElement.getElementId()));

        // 4. 새 순서에 삽입
        int insertIndex = Math.toIntExact(requestDto.getWordSeq() - 1);
        insertIndex = Math.max(0, Math.min(insertIndex, elements.size()));
        elements.add(insertIndex, targetElement);

        // 5. 순서 재정렬 (1부터 시작)
        for (int i = 0; i < elements.size(); i++) {
            elements.get(i).updateWordSeq((long) (i + 1));
        }
    }

    // #4. 문장요소 삭제하기
    @Override
    public void deleteElement(ElementDeleteRequestDto requestDto) {
        Element element = elementRepository.findById(requestDto.getElementId())
                .orElseThrow(ElementNotFoundException::new);

        elementRepository.delete(element);
    }

}
