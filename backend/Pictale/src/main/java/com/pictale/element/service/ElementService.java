package com.pictale.element.service;

import com.pictale.element.dto.request.ElementCreateRequestDto;
import com.pictale.element.dto.request.ElementUpdateRequestDto;
import com.pictale.element.dto.request.ElementDeleteRequestDto;
import com.pictale.element.dto.response.ElementListResponseDto;

public interface ElementService {

    Long createElement(ElementCreateRequestDto requestDto);
    ElementListResponseDto getElementsBySentenceId(Long sentenceId);
    void updateElementSeq(ElementUpdateRequestDto requestDto);
    void deleteElement(ElementDeleteRequestDto requestDto);

}
