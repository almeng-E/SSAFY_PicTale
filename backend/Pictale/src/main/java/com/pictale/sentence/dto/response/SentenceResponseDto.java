package com.pictale.sentence.dto.response;

import com.pictale.element.dto.response.ElementResponseDto;
import com.pictale.sentence.domain.Sentence;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
public class SentenceResponseDto {
    private Long sentenceId;
    private Long sentenceSeq;
    private List<ElementResponseDto> elements;

    public SentenceResponseDto(Sentence sentence, List<ElementResponseDto> elements) {
        this.sentenceId = sentence.getSentenceId();
        this.sentenceSeq = sentence.getSentenceSeq();
        this.elements = elements;
    }

    public SentenceResponseDto(Long sentenceSeq, List<ElementResponseDto> elements) {
        this.sentenceSeq = sentenceSeq;
        this.elements = elements;
    }

    public SentenceResponseDto(Long sentenceId, Long sentenceSeq) {
        this.sentenceId = sentenceId;
        this.sentenceSeq = sentenceSeq;
    }
}
