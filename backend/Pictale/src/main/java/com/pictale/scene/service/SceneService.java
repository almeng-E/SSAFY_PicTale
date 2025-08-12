package com.pictale.scene.service;

import com.pictale.scene.dto.request.SceneCreateRequestDto;
import com.pictale.scene.dto.request.SceneDeleteRequestDto;
import com.pictale.scene.dto.request.SceneUpdateRequestDto;
import com.pictale.scene.dto.response.SceneResponseDto;

public interface SceneService {
    Long createScene(SceneCreateRequestDto requestDto);
    SceneResponseDto getScene(Long sceneId);
    void updateScene(SceneUpdateRequestDto requestDto);
    void deleteScene(SceneDeleteRequestDto requestDto);
}
