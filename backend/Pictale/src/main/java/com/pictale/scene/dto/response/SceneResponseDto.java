package com.pictale.scene.dto.response;

import com.pictale.sentence.dto.response.SentenceResponseDto;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
@Schema(description = "장면 조회 응답 DTO")
public class SceneResponseDto {
    
    @Schema(description = "장면 순서", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long sceneSeq;

    @Schema(description = "시간대 이름(한국어)", example = "오전", requiredMode = Schema.RequiredMode.REQUIRED)
    private String timezoneNameKr;

    @Schema(description = "장소 이름(한국어)", example = "거실", requiredMode = Schema.RequiredMode.REQUIRED)
    private String placeNameKr;

    @Schema(description = "장면에 포함된 문장 목록", requiredMode = Schema.RequiredMode.REQUIRED)
    private List<SentenceResponseDto> sentences;
}
