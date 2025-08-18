package com.pictale.scene.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "장면 생성 요청 DTO")
public class SceneCreateRequestDto {

    @Schema(description = "시나리오 ID", example = "103", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long scenarioId;

    @Schema(description = "장소 ID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long placeId;

    @Schema(description = "시간대 ID", example = "2", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long timezoneId;

    @Schema(description = "장면 순서", example = "4", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long sceneSeq;

}
