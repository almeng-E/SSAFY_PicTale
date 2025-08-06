package com.pictale.scene.dto.request;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SceneCreateRequestDto {

    private Long scenarioId;
    private Long placeId;
    private Long timezoneId;
    private Long sceneSeq;

}
