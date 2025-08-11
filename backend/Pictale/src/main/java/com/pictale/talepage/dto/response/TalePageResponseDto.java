package com.pictale.talepage.dto.response;

import com.pictale.talepage.domain.TalePage;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "그림책 페이지 응답 DTO")
public class TalePageResponseDto {

    @Schema(description = "장면 순서", example = "1")
    private Long sceneSeq;

    @Schema(description = "장면 삽화 이미지 URL", example = "https://example.com/images/artwork1.png")
    private String sceneArtwork;

    @Schema(description = "장면 텍스트", example = "옛날 옛적에, 숲 속 깊은 곳에 작은 오두막이 있었어요.")
    private String sceneText;

    public static TalePageResponseDto from(TalePage page) {
        return new TalePageResponseDto(
                page.getSceneSeq(),
                page.getSceneArtwork(),
                page.getSceneText()
        );
    }
}
