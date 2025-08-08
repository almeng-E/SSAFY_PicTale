package com.pictale.tale.service;

import com.pictale.tale.dto.TaleListRequestDto;
import com.pictale.tale.dto.TaleListResponseDto;
import com.pictale.tale.repository.TaleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TaleServiceImpl implements TaleService {

    private final TaleRepository taleRepository;

    @Override
    public List<TaleListResponseDto> getAllPublishedTales(TaleListRequestDto requestDto) {
        return taleRepository.findAllPublishedTales();
    }
}