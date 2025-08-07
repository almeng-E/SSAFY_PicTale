package com.pictale.sentence.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
public class SentenceListResponseDto {
    private List<SentenceResponseDto> sentences;
}
