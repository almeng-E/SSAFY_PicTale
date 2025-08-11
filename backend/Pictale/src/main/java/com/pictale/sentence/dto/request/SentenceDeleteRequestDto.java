package com.pictale.sentence.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "문장 삭제 요청 DTO")
public class SentenceDeleteRequestDto {
    @Schema(description = "삭제할 문장 ID", example = "10", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long sentenceId;
}
