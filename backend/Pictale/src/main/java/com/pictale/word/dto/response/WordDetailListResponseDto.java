package com.pictale.word.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import java.util.List;

@Getter
@AllArgsConstructor
public class WordDetailListResponseDto {

    private final List<WordDetailResponseDto> wordDetails;

    public static WordDetailListResponseDto of(List<WordDetailResponseDto> wordDetails) {
        return new WordDetailListResponseDto(wordDetails);
    }
}
