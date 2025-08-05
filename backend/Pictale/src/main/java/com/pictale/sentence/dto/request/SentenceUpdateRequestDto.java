package com.pictale.sentence.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class SentenceUpdateRequestDto {
    private Long sentenceId;
    private Long sentenceSeq;
}
