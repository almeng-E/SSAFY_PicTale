package com.pictale.scene.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;

@Getter
@Schema(description = "장면 수정 요청 DTO")
public class SceneUpdateRequestDto {

    @Schema(description = "장면 ID", example = "2", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long sceneId;

    @Schema(description = "장소 ID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long placeId;

    @Schema(description = "시간대 ID", example = "2", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long timezoneId;

    @Schema(description = "장면 순서", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long sceneSeq;
}
