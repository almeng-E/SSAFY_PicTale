package com.pictale.talepage.service;

import com.pictale.talepage.dto.response.TalePageResponseDto;
import java.util.List;

public interface TalePageService {
    TalePageResponseDto getTalePage(Long taleId, Long sceneSeq);
    List<TalePageResponseDto> getAllTalePages(Long taleId);
}
