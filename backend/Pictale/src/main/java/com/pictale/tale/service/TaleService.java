package com.pictale.tale.service;

import com.pictale.tale.dto.TaleListRequestDto;
import com.pictale.tale.dto.TaleListResponseDto;

import java.util.List;

public interface TaleService {

    List<TaleListResponseDto> getAllPublishedTales(TaleListRequestDto requestDto);
}