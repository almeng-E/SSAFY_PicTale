package com.pictale.scene.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class SceneCreateRequestDto {

    private Long scenarioId;
    private Long placeId;
    private Long timezoneId;
    private Long sceneSeq;

}
