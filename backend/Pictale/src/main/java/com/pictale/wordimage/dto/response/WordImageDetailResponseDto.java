package com.pictale.wordimage.dto.response;

import com.pictale.word.dto.response.WordResponseDto;
import com.pictale.wordimage.domain.WordImage;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class WordImageDetailResponseDto {

    private Long wordImageId;
    private String img;
    private Long wordImgSeq;
    private WordResponseDto word;

    public static WordImageDetailResponseDto of(WordImage wordImage) {
        return new WordImageDetailResponseDto(
                wordImage.getWordImageId(),
                wordImage.getImg(),
                wordImage.getWordImgSeq(),
                WordResponseDto.of(wordImage.getWord())
        );
    }
}
