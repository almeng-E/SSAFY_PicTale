package com.pictale.sticker.service;

import com.pictale.sticker.domain.Sticker;
import com.pictale.sticker.dto.response.GetStickersResponseDto;
import com.pictale.sticker.repository.StickerRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
@Transactional
public class StickerServiceImpl implements StickerService{
    private final StickerRepository stickerRepository;
    @Override
    public List<GetStickersResponseDto> getStickers() {
        List<Sticker> stickers = stickerRepository.findAll();

        return stickers.stream()
                .map(GetStickersResponseDto::of)
                .collect(Collectors.toList());
    }
}
