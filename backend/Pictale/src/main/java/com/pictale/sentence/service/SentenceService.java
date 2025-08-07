package com.pictale.sentence.service;

import com.pictale.sentence.dto.request.SentenceCreateRequestDto;
import com.pictale.sentence.dto.request.SentenceDeleteRequestDto;
import com.pictale.sentence.dto.request.SentenceUpdateRequestDto;
import com.pictale.sentence.dto.response.SentenceListResponseDto;

public interface SentenceService {
    Long createSentence(SentenceCreateRequestDto requestDto);
    SentenceListResponseDto getSentencesBySceneId(Long sceneId);
    void updateSentenceSeq(SentenceUpdateRequestDto requestDto);
    void deleteSentence(SentenceDeleteRequestDto requestDto);
}
