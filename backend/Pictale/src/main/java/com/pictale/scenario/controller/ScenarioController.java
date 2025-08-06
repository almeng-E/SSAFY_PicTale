package com.pictale.scenario.controller;

import com.pictale.scenario.dto.request.ScenarioCreateRequestDto;
import com.pictale.scenario.dto.request.ScenarioDeleteRequestDto;
import com.pictale.scenario.dto.request.ScenarioUpdateRequestDto;
import com.pictale.scenario.dto.response.ScenarioResponseDto;
import com.pictale.scenario.service.ScenarioService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/scenarios")
@RequiredArgsConstructor
public class ScenarioController {

    private final ScenarioService scenarioService;

    @PostMapping
    public ResponseEntity<Long> createScenario(@Valid @RequestBody ScenarioCreateRequestDto requestDto) {
        Long scenarioId = scenarioService.createScenario(requestDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(scenarioId);
    }

    @GetMapping("/{scenarioId}")
    public ResponseEntity<Map<String, ScenarioResponseDto>> getScenario(@PathVariable Long scenarioId) {
        ScenarioResponseDto responseDto = scenarioService.getScenarioById(scenarioId);
        return ResponseEntity.ok(Map.of("scenario", responseDto));
    }

    @PutMapping
    public ResponseEntity<Void> updateScenario(@Valid @RequestBody ScenarioUpdateRequestDto requestDto) {
        scenarioService.updateScenario(requestDto);
        return ResponseEntity.ok().build();
    }
    @DeleteMapping
    public ResponseEntity<Void> deleteScenario(@Valid @RequestBody ScenarioDeleteRequestDto requestDto) {
        scenarioService.deleteScenario(requestDto);
        return ResponseEntity.ok().build();
    }

}