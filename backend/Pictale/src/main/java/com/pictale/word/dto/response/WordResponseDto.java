package com.pictale.word.dto.response;

import com.pictale.word.domain.Word;
import com.pictale.wordgroup.dto.WordGroupResponseDto;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public class WordResponseDto {
    private final Long wordId;
    private final String word;
    private final WordGroupResponseDto wordGroup;

    public static WordResponseDto of(final Word word){
        return new WordResponseDto(
                word.getWordId(),
                word.getWord(),
                WordGroupResponseDto.of(word.getWordGroup())
        );
    }
}
