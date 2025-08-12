package com.pictale.scene.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "장면 삭제 요청 DTO")
public class SceneDeleteRequestDto {

    @Schema(description = "장면 ID", example = "2", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long sceneId;

}
