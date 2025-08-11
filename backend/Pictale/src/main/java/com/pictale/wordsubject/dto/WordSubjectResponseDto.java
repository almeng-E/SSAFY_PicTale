package com.pictale.wordsubject.dto;

import com.pictale.word.dto.response.WordResponseDto;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
@Schema(description = "주제별 단어 응답 DTO")
public class WordSubjectResponseDto {

    @Schema(description = "주제 ID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long subjectId;

    @Schema(description = "주제 이름", example = "일상", requiredMode = Schema.RequiredMode.REQUIRED)
    private String subjectName;

    @Schema(description = "해당 주제에 속한 단어 목록", requiredMode = Schema.RequiredMode.REQUIRED)
    private List<WordResponseDto> words;
}
