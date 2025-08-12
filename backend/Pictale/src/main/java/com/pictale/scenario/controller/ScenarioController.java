package com.pictale.scenario.controller;

import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.scenario.dto.request.ScenarioCreateRequestDto;
import com.pictale.scenario.dto.request.ScenarioDeleteRequestDto;
import com.pictale.scenario.dto.request.ScenarioUpdateRequestDto;
import com.pictale.scenario.dto.response.ScenarioResponseDto;
import com.pictale.scenario.service.ScenarioService;
import com.pictale.user.repository.UserRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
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
@Tag(name = "Scenario API", description = "시나리오 관리 API")
public class ScenarioController {

    private final ScenarioService scenarioService;
    private final UserRepository userRepository;

    @PostMapping
    @Operation(
            summary = "시나리오 생성",
            description = "새로운 시나리오를 생성합니다.",
            responses = {
                    @ApiResponse(responseCode = "201", description = "시나리오 생성 성공"),
                    @ApiResponse(responseCode = "404", description = "인증되지 않은 사용자")
            }
    )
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
    @Operation(
            summary = "시나리오 조회",
            description = "시나리오 ID로 상세 정보를 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "조회 성공",
                            content = @Content(schema = @Schema(implementation = ScenarioResponseDto.class))
                    ),
            }
    )
    @Parameter(description = "시나리오 ID", example = "1", required = true)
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
    @Operation(
            summary = "시나리오 수정",
            description = "시나리오 정보를 수정합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "수정 성공"),
                    @ApiResponse(responseCode = "404", description = "인증되지 않은 사용자")
            }
    )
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
    @Operation(
            summary = "시나리오 삭제",
            description = "시나리오를 삭제합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "삭제 성공"),
                    @ApiResponse(responseCode = "404", description = "인증되지 않은 사용자")
            }
    )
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