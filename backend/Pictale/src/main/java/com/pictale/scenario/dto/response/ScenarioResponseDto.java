package com.pictale.scenario.dto.response;

import com.pictale.scene.dto.response.SceneResponseDto;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
public class ScenarioResponseDto {
    private Long scenarioId;
    private String scenarioName;
    private String subjectName;
    private List<SceneResponseDto> scenes;

}