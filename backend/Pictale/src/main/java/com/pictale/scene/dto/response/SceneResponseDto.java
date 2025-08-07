package com.pictale.scene.dto.response;

import com.pictale.sentence.dto.response.SentenceResponseDto;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
public class SceneResponseDto {
    private Long sceneSeq;
    private String timezoneNameKr;
    private String placeNameKr;
    private List<SentenceResponseDto> sentences;
}
