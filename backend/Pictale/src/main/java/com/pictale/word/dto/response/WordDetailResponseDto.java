package com.pictale.word.dto.response;

import com.pictale.word.domain.Word;
import com.pictale.wordgroup.dto.WordGroupResponseDto;
import com.pictale.wordimage.domain.WordImage;
import com.pictale.wordimage.dto.response.WordImageResponseDto;

import lombok.AccessLevel;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.lang.Nullable;

@Getter
@RequiredArgsConstructor(access = AccessLevel.PRIVATE)
public class WordDetailResponseDto {
    private final Long wordId;
    private final String word;
    private final WordGroupResponseDto wordGroup;
    @Nullable
    private final WordImageResponseDto wordImage;

    public static WordDetailResponseDto of(final Word word, @Nullable final WordImage wordImage){
        return new WordDetailResponseDto(
                word.getWordId(),
                word.getWord(),
                WordGroupResponseDto.of(word.getWordGroup()),
                wordImage != null ? WordImageResponseDto.of(wordImage) : null
        );
    }
}
