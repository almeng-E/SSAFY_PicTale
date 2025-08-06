package com.pictale.element.dto.response;

import com.pictale.word.dto.response.WordDetailResponseDto;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class ElementResponseDto {
    private final WordDetailResponseDto word;
    private Long wordSeq;
}