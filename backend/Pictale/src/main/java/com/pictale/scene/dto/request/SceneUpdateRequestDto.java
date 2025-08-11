package com.pictale.scene.dto.request;

import lombok.Getter;

@Getter
public class SceneUpdateRequestDto {
    private Long sceneId;
    private Long placeId;
    private Long timezoneId;
    private Long sceneSeq;
}
