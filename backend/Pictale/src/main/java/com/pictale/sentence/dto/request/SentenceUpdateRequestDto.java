package com.pictale.sentence.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class SentenceUpdateRequestDto {
    @Schema(description = "문장 ID", example = "10", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long sentenceId;

    @Schema(description = "새로운 문장 순서", example = "2", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long sentenceSeq;
}
