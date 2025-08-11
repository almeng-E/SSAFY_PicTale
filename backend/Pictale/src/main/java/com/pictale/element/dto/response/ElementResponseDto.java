package com.pictale.element.dto.response;

import com.pictale.word.domain.Word;
import com.pictale.word.dto.response.WordDetailResponseDto;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class ElementResponseDto {
    private final WordDetailResponseDto word;
    private Long wordSeq;

    public ElementResponseDto(Word word, Long wordSeq) {
        this.word = WordDetailResponseDto.of(word, null);
        this.wordSeq = wordSeq;
    }
}