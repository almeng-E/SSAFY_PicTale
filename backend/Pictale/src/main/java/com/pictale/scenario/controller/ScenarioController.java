package com.pictale.scenario.controller;

import com.pictale.scenario.dto.ScenarioResponseDto;
import com.pictale.scenario.service.ScenarioService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/scenarios")
@RequiredArgsConstructor
public class ScenarioController {

    private final ScenarioService scenarioService;

    @GetMapping("/{scenarioId}")
    public ResponseEntity<ScenarioResponseDto> getScenario(@PathVariable Long scenarioId) {
        ScenarioResponseDto response = scenarioService.getScenario(scenarioId);
        return ResponseEntity.ok(response);
    }
}