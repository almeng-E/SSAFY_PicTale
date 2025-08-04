package com.pictale.scene.service;

import com.pictale.scene.dto.SceneCreateRequestDto;
import com.pictale.scene.dto.SceneDeleteRequestDto;

public interface SceneService {
    void createScene(SceneCreateRequestDto requestDto);
    void deleteScene(SceneDeleteRequestDto requestDto);
}
