package com.pictale.sticker.dto.response;

import com.pictale.sticker.domain.Sticker;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "스티커 목록 응답 DTO")
public class GetStickersResponseDto {

    @Schema(name = "stickerId", description = "스티커 ID", example = "5")
    private Long stickerId;

    @Schema(name = "stickerImage", description = "스티커 이미지 URL", example = "https://example.com/stickers/5.png")
    private String stickerImage;

    public static GetStickersResponseDto of(Sticker sticker) {
        return new GetStickersResponseDto(
                sticker.getId(),
                sticker.getStickerImg()
        );
    }
}