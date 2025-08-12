package com.pictale.wordimage.dto.response;

import com.pictale.wordimage.domain.WordImage;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "단어 이미지 응답 DTO")
public class WordImageResponseDto {

    @Schema(description = "단어 이미지 ID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long wordImageId;

    @Schema(description = "이미지 URL", example = "https://example.com/word-image.png", requiredMode = Schema.RequiredMode.REQUIRED)
    private String img;

    @Schema(description = "이미지 캡션", example = "파란 하늘과 구름", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
    private String wordImageCaption;

    public static WordImageResponseDto of(WordImage wordImage) {
        return new WordImageResponseDto(
                wordImage.getWordImageId(),
                wordImage.getImg(),
                wordImage.getWordImageCaption()
        );
    }
}
