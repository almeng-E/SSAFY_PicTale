package com.pictale.word.dto.response;

import com.pictale.word.domain.Word;
import com.pictale.wordgroup.dto.response.WordGroupResponseDto;
import com.pictale.wordimage.domain.WordImage;
import com.pictale.wordimage.dto.response.WordImageResponseDto;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.util.List;

@Getter
@RequiredArgsConstructor(access = AccessLevel.PRIVATE)
@Schema(description = "단어 상세 목록 응답 DTO (여러 이미지 포함)")
public class WordDetailsResponseDto {

    @Schema(description = "단어 ID", example = "204", requiredMode = Schema.RequiredMode.REQUIRED)
    private final Long wordId;

    @Schema(description = "단어명", example = "임금님", requiredMode = Schema.RequiredMode.REQUIRED)
    private final String word;

    @Schema(description = "단어 그룹 정보", requiredMode = Schema.RequiredMode.REQUIRED)
    private final WordGroupResponseDto wordGroup;

    @Schema(description = "단어 이미지 목록", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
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
