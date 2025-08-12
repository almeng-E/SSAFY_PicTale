package com.pictale.element.dto.response;

import com.pictale.word.domain.Word;
import com.pictale.word.dto.response.WordDetailResponseDto;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "문장 요소 응답 DTO")
public class ElementResponseDto {

    @Schema(description = "문장 요소 응답 DTO")
    private final WordDetailResponseDto word;

    @Schema(description = "문장 내 단어 순서", example = "1")
    private Long wordSeq;

    public ElementResponseDto(Word word, Long wordSeq) {
        this.word = WordDetailResponseDto.of(word, null);
        this.wordSeq = wordSeq;
    }
}