package com.pictale.scene.controller;

import com.pictale.scene.dto.SceneCreateRequestDto;
import com.pictale.scene.dto.SceneDeleteRequestDto;
import com.pictale.scene.service.SceneService;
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

    @DeleteMapping
    public ResponseEntity<Void> deleteScene(@RequestBody SceneDeleteRequestDto requestDto) {
        sceneService.deleteScene(requestDto);
        return ResponseEntity.ok().build();
    }
}
