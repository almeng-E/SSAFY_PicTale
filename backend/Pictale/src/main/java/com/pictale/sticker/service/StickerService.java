package com.pictale.sticker.service;

import com.pictale.sticker.dto.response.GetStickersResponseDto;

import java.util.List;

public interface StickerService {
    List<GetStickersResponseDto> getStickers();
}
