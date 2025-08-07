package com.pictale.scenario.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;

@Getter
public class ScenarioUpdateRequestDto {
    @NotNull(message = "scenarioId는 필수입니다.")
    private Long scenarioId;

    @NotBlank(message = "시나리오 제목은 필수입니다.")
    private String scenarioTitle;

    @NotNull(message = "subjectId는 필수입니다.")
    private Long subjectId;
}
