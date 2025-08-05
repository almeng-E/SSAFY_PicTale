package com.pictale.reaction.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class AddStickerRequestDto {
    private Long stickerId;
    private Long taleId;
    private int x;
    private int y;
}
