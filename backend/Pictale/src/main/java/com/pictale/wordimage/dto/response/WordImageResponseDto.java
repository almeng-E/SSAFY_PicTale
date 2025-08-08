package com.pictale.wordimage.dto.response;

import com.pictale.wordimage.domain.WordImage;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class WordImageResponseDto {

    private Long wordImageId;
    private String img;
    private String wordImageCaption;

    public static WordImageResponseDto of(WordImage wordImage) {
        return new WordImageResponseDto(
                wordImage.getWordImageId(),
                wordImage.getImg(),
                wordImage.getWordImageCaption()
        );
    }
}
