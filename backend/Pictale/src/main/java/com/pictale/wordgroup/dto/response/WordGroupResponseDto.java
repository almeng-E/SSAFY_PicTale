package com.pictale.wordgroup.dto.response;

import com.pictale.wordgroup.domain.WordGroup;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
@Schema(description = "단어 그룹 응답 DTO")
public class WordGroupResponseDto {

    @Schema(description = "단어 그룹 ID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    private final Long wordGroupId;

    @Schema(description = "단어 그룹명", example = "동물", requiredMode = Schema.RequiredMode.REQUIRED)
    private final String wordGroup;

    public static WordGroupResponseDto of(final WordGroup wordGroup){
        return new WordGroupResponseDto(
                wordGroup.getWordGroupId(),
                wordGroup.getWordGroup()
        );
    }
}
