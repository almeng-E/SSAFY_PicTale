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
import com.pictale.word.repository.WordRepository;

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

        Element element = new Element(word, sentence, nextSeq);
        return elementRepository.save(element).getId();
    }

    // #2. 문장요소 조회하기 (가져오기)
    @Override
    @Transactional(readOnly = true)
    public ElementListResponseDto getElementsBySentenceId(Long sentenceId) {
        List<Element> elements = elementRepository.findBySentenceIdOrderByWordSeq(sentenceId);

        List<ElementResponseDto> result = elements.stream()
                .map(e -> new ElementResponseDto(e.getWord().getWord(), e.getWordSeq()))
                .toList();

        return new ElementListResponseDto(result);
    }

    // #3. 문장요소 순서 수정하기
    @Override
    public void updateElementSeq(ElementUpdateRequestDto requestDto) {
        Element element = elementRepository.findById(requestDto.getElementId())
                .orElseThrow(ElementNotFoundException::new);

        element.updateWordSeq(requestDto.getWordSeq());
    }

    // #4. 문장요소 삭제하기
    @Override
    public void deleteElement(ElementDeleteRequestDto requestDto) {
        Element element = elementRepository.findById(requestDto.getElementId())
                .orElseThrow(ElementNotFoundException::new);

        elementRepository.delete(element);
    }

}
