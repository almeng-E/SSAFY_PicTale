package com.pictale.scenario.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ScenarioDeleteRequestDto {
    @NotNull(message = "scenarioId는 필수입니다.")
    private Long scenarioId;
}
