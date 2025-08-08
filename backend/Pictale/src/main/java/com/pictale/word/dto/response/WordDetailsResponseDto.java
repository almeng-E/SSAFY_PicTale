package com.pictale.word.dto.response;

import com.pictale.word.domain.Word;
import com.pictale.wordgroup.dto.WordGroupResponseDto;
import com.pictale.wordimage.domain.WordImage;
import com.pictale.wordimage.dto.response.WordImageResponseDto;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.util.List;

@Getter
@RequiredArgsConstructor(access = AccessLevel.PRIVATE)
public class WordDetailsResponseDto {
    private final Long wordId;
    private final String word;
    private final WordGroupResponseDto wordGroup;
    private final List<WordImageResponseDto> wordImage;

    public static WordDetailsResponseDto of(final Word word, final List<WordImage> images) {
        List<WordImageResponseDto> mapped =
                images == null ? List.of() : images.stream()
                        .map(WordImageResponseDto::of)
                        .toList();

        return new WordDetailsResponseDto(
                word.getWordId(),
                word.getWord(),
                WordGroupResponseDto.of(word.getWordGroup()),
                mapped
        );
    }
}
