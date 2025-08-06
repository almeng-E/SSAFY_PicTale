package com.pictale.scenario.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ScenarioCreateRequestDto {
    @NotNull(message = "subjectId는 필수입니다.")
    private Long subjectId;
}
