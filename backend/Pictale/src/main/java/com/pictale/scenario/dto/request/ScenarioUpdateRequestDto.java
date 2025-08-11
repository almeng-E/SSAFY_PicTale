package com.pictale.scenario.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;

@Getter
@Schema(description = "시나리오 수정 요청 DTO")
public class ScenarioUpdateRequestDto {

    @Schema(description = "시나리오 ID", example = "10", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "scenarioId는 필수입니다.")
    private Long scenarioId;

    @Schema(description = "시나리오 제목", example = "우리 가족의 모험", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotBlank(message = "시나리오 제목은 필수입니다.")
    private String scenarioTitle;

    @Schema(description = "주제 ID", example = "3", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "subjectId는 필수입니다.")
    private Long subjectId;
}
