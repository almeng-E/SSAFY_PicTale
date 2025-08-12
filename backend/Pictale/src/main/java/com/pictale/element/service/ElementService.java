package com.pictale.element.service;

import com.pictale.element.dto.request.ElementCreateRequestDto;
import com.pictale.element.dto.request.ElementUpdateRequestDto;
import com.pictale.element.dto.request.ElementDeleteRequestDto;
import com.pictale.element.dto.response.ElementCreateResponseDto;
import com.pictale.element.dto.response.ElementListResponseDto;

public interface ElementService {

    ElementCreateResponseDto createElement(String email, ElementCreateRequestDto requestDto);
    ElementListResponseDto getElementsBySentenceId(Long sentenceId);
    void updateElementSeq(ElementUpdateRequestDto requestDto);
    void deleteElement(ElementDeleteRequestDto requestDto);

}
