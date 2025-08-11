package com.pictale.sentence.dto.response;

import com.pictale.element.dto.response.ElementResponseDto;
import com.pictale.sentence.domain.Sentence;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
@Schema(description = "문장 응답 DTO")
public class SentenceResponseDto {

    @Schema(description = "문장 ID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long sentenceId;

    @Schema(description = "문장 순서", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long sentenceSeq;

    @Schema(description = "문장 요소 목록", requiredMode = Schema.RequiredMode.REQUIRED)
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
