package com.pictale.sentence.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "문장 생성 요청 DTO")
public class SentenceCreateRequestDto {
    @Schema(description = "장면 ID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long sceneId;
}
