package com.pictale.wordgroup.dto;

import com.pictale.wordgroup.domain.WordGroup;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public class WordGroupResponseDto {

    private final Long wordGroupId;
    private final String wordGroup;

    public static WordGroupResponseDto of(final WordGroup wordGroup){
        return new WordGroupResponseDto(
                wordGroup.getWordGroupId(),
                wordGroup.getWordGroup()
        );
    }
}
