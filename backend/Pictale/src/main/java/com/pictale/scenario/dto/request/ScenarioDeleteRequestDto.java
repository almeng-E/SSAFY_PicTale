package com.pictale.scenario.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;

@Getter
public class ScenarioDeleteRequestDto {
    @NotNull(message = "scenarioId는 필수입니다.")
    private Long scenarioId;
}
