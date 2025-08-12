package com.pictale.word.dto.response;

import com.pictale.word.domain.Word;
import com.pictale.wordgroup.dto.response.WordGroupResponseDto;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
@Schema(description = "단어 응답 DTO")
public class WordResponseDto {

    @Schema(description = "단어 ID", example = "204", requiredMode = Schema.RequiredMode.REQUIRED)
    private final Long wordId;

    @Schema(description = "단어명", example = "임금님", requiredMode = Schema.RequiredMode.REQUIRED)
    private final String word;

    @Schema(description = "단어 그룹 정보", requiredMode = Schema.RequiredMode.REQUIRED)
    private final WordGroupResponseDto wordGroup;

    public static WordResponseDto of(final Word word){
        return new WordResponseDto(
                word.getWordId(),
                word.getWord(),
                WordGroupResponseDto.of(word.getWordGroup())
        );
    }
}
