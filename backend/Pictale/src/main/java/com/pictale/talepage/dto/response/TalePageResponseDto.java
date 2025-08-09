package com.pictale.talepage.dto.response;

import com.pictale.talepage.domain.TalePage;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class TalePageResponseDto {
    private Long sceneSeq;
    private String sceneArtwork;
    private String sceneText;

    public static TalePageResponseDto from(TalePage page) {
        return new TalePageResponseDto(
                page.getSceneSeq(),
                page.getSceneArtwork(),
                page.getSceneText()
        );
    }
}
