package com.pictale.scenario.controller;

import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.scenario.dto.request.ScenarioCreateRequestDto;
import com.pictale.scenario.dto.request.ScenarioDeleteRequestDto;
import com.pictale.scenario.dto.request.ScenarioUpdateRequestDto;
import com.pictale.scenario.dto.response.ScenarioResponseDto;
import com.pictale.scenario.service.ScenarioService;
import com.pictale.user.repository.UserRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/scenarios")
@RequiredArgsConstructor
public class ScenarioController {

    private final ScenarioService scenarioService;
    private final UserRepository userRepository;

    @PostMapping
    public ResponseEntity<Long> createScenario(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody ScenarioCreateRequestDto requestDto) {

        if (userDetails == null) {
            throw new UserNotFoundException();
        }

        String email = userDetails.getUsername();
        Long userId = userRepository.findByEmail(email)
                .orElseThrow(UserNotFoundException::new)
                .getUserId();

        Long scenarioId = scenarioService.createScenario(requestDto, userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(scenarioId);
    }

    @GetMapping("/{scenarioId}")
    public ResponseEntity<ScenarioResponseDto> getScenario(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long scenarioId) {

        if (userDetails == null) {
            throw new UserNotFoundException();
        }

        String email = userDetails.getUsername();
        Long userId = userRepository.findByEmail(email)
                .orElseThrow(UserNotFoundException::new)
                .getUserId();

        ScenarioResponseDto responseDto = scenarioService.getScenarioById(scenarioId, userId);
        return ResponseEntity.ok(responseDto);
    }

    @PutMapping
    public ResponseEntity<Void> updateScenario(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody ScenarioUpdateRequestDto requestDto) {

        if (userDetails == null) {
            throw new UserNotFoundException();
        }

        String email = userDetails.getUsername();
        Long userId = userRepository.findByEmail(email)
                .orElseThrow(UserNotFoundException::new)
                .getUserId();

        scenarioService.updateScenario(requestDto, userId);
        return ResponseEntity.ok().build();
    }
    @DeleteMapping
    public ResponseEntity<Void> deleteScenario(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody ScenarioDeleteRequestDto requestDto) {

        if (userDetails == null) {
            throw new UserNotFoundException();
        }

        String email = userDetails.getUsername();
        Long userId = userRepository.findByEmail(email)
                .orElseThrow(UserNotFoundException::new)
                .getUserId();

        scenarioService.deleteScenario(requestDto, userId);
        return ResponseEntity.ok().build();
    }

}