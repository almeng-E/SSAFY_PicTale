package com.pictale.scene.controller;

import com.pictale.scene.dto.request.SceneCreateRequestDto;
import com.pictale.scene.dto.request.SceneDeleteRequestDto;
import com.pictale.scene.dto.request.SceneUpdateRequestDto;
import com.pictale.scene.dto.response.SceneResponseDto;
import com.pictale.scene.service.SceneService;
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
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/scenes")
@RequiredArgsConstructor
@Tag(name = "Scene API", description = "그림책 장면(Scene) 관련 API")
public class SceneController {

    private final SceneService sceneService;

    @PostMapping
    @Operation(
            summary = "장면 생성",
            description = "새로운 장면을 생성합니다.",
            responses = {
                    @ApiResponse(responseCode = "201", description = "장면 생성 성공")
            }
    )
    public ResponseEntity<Void> createScene(@RequestBody SceneCreateRequestDto requestDto) {
        sceneService.createScene(requestDto);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @GetMapping("/{sceneId}")
    @Operation(
            summary = "장면 조회",
            description = "특정 장면 ID로 장면을 조회합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "장면 조회 성공",
                            content = @Content(schema = @Schema(implementation = SceneResponseDto.class)))
            }
    )
    @Parameter(name = "sceneId", description = "조회할 장면 ID", example = "1", required = true)
    public ResponseEntity<SceneResponseDto> getScene(@PathVariable Long sceneId) {
        return ResponseEntity.ok(sceneService.getScene(sceneId));
    }

    @PutMapping
    @Operation(
            summary = "장면 수정",
            description = "기존 장면의 정보를 수정합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "장면 수정 성공")
            }
    )
    public ResponseEntity<Void> updateScene(@RequestBody @Valid SceneUpdateRequestDto requestDto) {
        sceneService.updateScene(requestDto);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping
    @Operation(
            summary = "장면 삭제",
            description = "특정 장면을 삭제합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "장면 삭제 성공")
            }
    )
    public ResponseEntity<Void> deleteScene(@RequestBody SceneDeleteRequestDto requestDto) {
        sceneService.deleteScene(requestDto);
        return ResponseEntity.ok().build();
    }
}
