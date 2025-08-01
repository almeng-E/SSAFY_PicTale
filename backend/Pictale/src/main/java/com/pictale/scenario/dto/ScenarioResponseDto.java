package com.pictale.scenario.dto;

import com.pictale.scenario.domain.Scenario;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
@Builder
public class ScenarioResponseDto {
    private Long scenarioId;
    private String scenarioName;
    private String subjectName;

    public static ScenarioResponseDto of(Scenario scenario) {
        return ScenarioResponseDto.builder()
                .scenarioId(scenario.getScenarioId())
                .scenarioName(scenario.getScenarioName())
                .subjectName(scenario.getSubject().getSubjectName())
                .build();
    }

}