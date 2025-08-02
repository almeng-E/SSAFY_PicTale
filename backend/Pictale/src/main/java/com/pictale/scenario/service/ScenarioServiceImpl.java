package com.pictale.scenario.service;

import com.pictale.scenario.domain.Scenario;
import com.pictale.scenario.dto.ScenarioResponseDto;
import com.pictale.scenario.repository.ScenarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ScenarioServiceImpl implements ScenarioService {

    private final ScenarioRepository scenarioRepository;

    @Override
    public ScenarioResponseDto getScenario(Long scenarioId) {
        Scenario scenario = scenarioRepository.findById(scenarioId)
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 시나리오입니다."));

        return ScenarioResponseDto.of(scenario);
    }
}