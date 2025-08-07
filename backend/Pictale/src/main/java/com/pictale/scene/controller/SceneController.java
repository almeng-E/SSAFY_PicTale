package com.pictale.scene.controller;

import com.pictale.scene.dto.request.SceneCreateRequestDto;
import com.pictale.scene.dto.request.SceneDeleteRequestDto;
import com.pictale.scene.dto.request.SceneUpdateRequestDto;
import com.pictale.scene.dto.response.SceneResponseDto;
import com.pictale.scene.service.SceneService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/scenes")
@RequiredArgsConstructor
public class SceneController {

    private final SceneService sceneService;

    @PostMapping
    public ResponseEntity<Void> createScene(@RequestBody SceneCreateRequestDto requestDto) {
        sceneService.createScene(requestDto);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @GetMapping("/{sceneId}")
    public ResponseEntity<SceneResponseDto> getScene(@PathVariable Long sceneId) {
        return ResponseEntity.ok(sceneService.getScene(sceneId));
    }

    @PutMapping
    public ResponseEntity<Void> updateScene(@RequestBody @Valid SceneUpdateRequestDto requestDto) {
        sceneService.updateScene(requestDto);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping
    public ResponseEntity<Void> deleteScene(@RequestBody SceneDeleteRequestDto requestDto) {
        sceneService.deleteScene(requestDto);
        return ResponseEntity.ok().build();
    }
}
