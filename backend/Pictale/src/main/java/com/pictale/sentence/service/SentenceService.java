package com.pictale.sentence.service;

import com.pictale.sentence.dto.request.SentenceCreateRequestDto;
import com.pictale.sentence.dto.request.SentenceDeleteRequestDto;
import com.pictale.sentence.dto.request.SentenceUpdateRequestDto;

public interface SentenceService {
    Long createSentence(SentenceCreateRequestDto requestDto);
    void updateSentenceSeq(SentenceUpdateRequestDto requestDto);
    void deleteSentence(SentenceDeleteRequestDto requestDto);
}
