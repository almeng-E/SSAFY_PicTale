package com.pictale.scenario.service;

import com.pictale.scenario.dto.ScenarioResponseDto;

public interface ScenarioService {
    ScenarioResponseDto getScenario(Long scenarioId);
}