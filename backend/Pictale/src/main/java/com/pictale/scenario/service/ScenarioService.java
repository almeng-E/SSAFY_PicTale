package com.pictale.scenario.service;

import com.pictale.scenario.dto.request.ScenarioCreateRequestDto;
import com.pictale.scenario.dto.request.ScenarioDeleteRequestDto;
import com.pictale.scenario.dto.request.ScenarioUpdateRequestDto;
import com.pictale.scenario.dto.response.ScenarioResponseDto;

public interface ScenarioService {
    Long createScenario(ScenarioCreateRequestDto requestDto);
    ScenarioResponseDto getScenarioById(Long scenarioId);
    void updateScenario(ScenarioUpdateRequestDto requestDto);
    void deleteScenario(ScenarioDeleteRequestDto requestDto);
}