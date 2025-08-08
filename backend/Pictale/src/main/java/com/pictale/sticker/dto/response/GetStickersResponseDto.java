package com.pictale.sticker.dto.response;

import com.pictale.sticker.domain.Sticker;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class GetStickersResponseDto {
    private Long stickerId;
    private String stickerImage;

    public static GetStickersResponseDto of(Sticker sticker) {
        return new GetStickersResponseDto(
                sticker.getId(),
                sticker.getStickerImg()
        );
    }
}