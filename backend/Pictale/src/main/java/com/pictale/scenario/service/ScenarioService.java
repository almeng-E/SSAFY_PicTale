package com.pictale.scenario.service;

import com.pictale.scenario.dto.request.ScenarioCreateRequestDto;
import com.pictale.scenario.dto.request.ScenarioDeleteRequestDto;
import com.pictale.scenario.dto.request.ScenarioUpdateRequestDto;
import com.pictale.scenario.dto.response.ScenarioResponseDto;

public interface ScenarioService {
    Long createScenario(ScenarioCreateRequestDto requestDto, Long userId);
    ScenarioResponseDto getScenarioById(Long scenarioId, Long userId);
    void updateScenario(ScenarioUpdateRequestDto requestDto, Long userId);
    void deleteScenario(ScenarioDeleteRequestDto requestDto, Long userId);

}