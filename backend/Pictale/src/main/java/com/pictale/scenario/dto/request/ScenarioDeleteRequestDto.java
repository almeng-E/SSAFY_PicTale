package com.pictale.scenario.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;

@Getter
@Schema(description = "시나리오 삭제 요청 DTO")

public class ScenarioDeleteRequestDto {

    @Schema(description = "시나리오 ID", example = "10", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "scenarioId는 필수입니다.")
    private Long scenarioId;
}
