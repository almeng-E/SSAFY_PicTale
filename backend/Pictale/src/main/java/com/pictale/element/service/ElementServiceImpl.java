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
import com.pictale.sentence.exception.SentenceNotFoundException;
import com.pictale.sentence.repository.SentenceRepository;

import com.pictale.word.domain.Word;
import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.word.repository.WordRepository;

import com.pictale.wordimage.domain.WordImage;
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
                .orElseThrow(SentenceNotFoundException::new);

        Word word = wordRepository.findById(requestDto.getWordId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 단어입니다."));
        
        // TODO  : 선택한 단어 ID에 맞춰서 단어 이미지 ID가 있으면 DB에 포함, 없으면 NULL로 저장 (WordServiceImpl - getWordDetail)

        // wordSeq 자동 할당 (기존 max + 1)
        Long maxSeq = elementRepository.findMaxWordSeqBySentenceId(requestDto.getSentenceId());
        Long nextSeq = (maxSeq == null) ? 1L : maxSeq + 1;

        Element element = new Element(sentence, word, nextSeq);
        elementRepository.save(element);

        return element.getElementId();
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
        Element targetElement = elementRepository.findById(requestDto.getElementId())
                .orElseThrow(ElementNotFoundException::new);

        List<Element> elements = elementRepository.findBySentenceIdOrderByWordSeq(
                targetElement.getSentence().getSentenceId());

        elements.removeIf(e -> e.getElementId().equals(targetElement.getElementId()));

        int insertIndex = Math.toIntExact(requestDto.getWordSeq() - 1);
        insertIndex = Math.max(0, Math.min(insertIndex, elements.size()));
        elements.add(insertIndex, targetElement);

        for (int i = 0; i < elements.size(); i++) {
            elements.get(i).updateWordSeq((long) (i + 1));
        }
    }

    // #4. 문장요소 삭제하기
    @Override
    @Transactional
    public void deleteElement(ElementDeleteRequestDto requestDto) {
        Element target = elementRepository.findById(requestDto.getElementId())
                .orElseThrow(ElementNotFoundException::new);

        Long sentenceId = target.getSentence().getSentenceId();
        Long deletedSeq = target.getWordSeq();

        elementRepository.delete(target);

        List<Element> elementsToUpdate =
                elementRepository.findBySentence_SentenceIdAndWordSeqGreaterThanOrderByWordSeqAsc(sentenceId, deletedSeq);

        for (Element element : elementsToUpdate) {
            element.updateWordSeq(element.getWordSeq() - 1);
        }
    }

}
