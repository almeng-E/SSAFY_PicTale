package com.pictale.sentence.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
@Schema(description = "문장 목록 응답 DTO")
public class SentenceListResponseDto {
    @Schema(description = "문장 목록", requiredMode = Schema.RequiredMode.REQUIRED)
    private List<SentenceResponseDto> sentences;
}
