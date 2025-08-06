package com.pictale.scene.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SceneUpdateRequestDto {
    private Long sceneId;
    private Long placeId;
    private Long timezoneId;
    private Long sceneSeq;
}
