package com.pictale.wordimage.dto.response;

import com.pictale.word.dto.response.WordResponseDto;
import com.pictale.wordimage.domain.WordImage;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "단어 이미지 상세 응답 DTO")
public class WordImageDetailResponseDto {

    @Schema(description = "단어 이미지 ID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long wordImageId;

    @Schema(description = "이미지 URL", example = "https://example.com/word-image.png", requiredMode = Schema.RequiredMode.REQUIRED)
    private String img;

    @Schema(description = "이미지 캡션", example = "빨간 사과", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
    private String wordImageCaption;

    @Schema(description = "연관 단어 정보", requiredMode = Schema.RequiredMode.REQUIRED)
    private WordResponseDto word;

    public static WordImageDetailResponseDto of(WordImage wordImage) {
        return new WordImageDetailResponseDto(
                wordImage.getWordImageId(),
                wordImage.getImg(),
                wordImage.getWordImageCaption(),
                WordResponseDto.of(wordImage.getWord())
        );
    }
}
