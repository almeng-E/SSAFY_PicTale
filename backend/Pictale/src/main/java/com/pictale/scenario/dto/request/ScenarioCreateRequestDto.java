package com.pictale.scenario.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;

@Getter
public class ScenarioCreateRequestDto {
    @NotNull(message = "subjectId는 필수입니다.")
    private Long subjectId;
}
