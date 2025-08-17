package com.pictale.reaction.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
@Schema(description = "반응 추가 요청 DTO")
public class AddStickerRequestDto {

    @Schema(name = "stickerId", description = "추가할 스티커 ID", example = "3", requiredMode = Schema.RequiredMode.REQUIRED)
    private List<Long> stickerId;

    @Schema(name = "taleId", description = "스티커를 추가할 동화 ID", example = "2", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long taleId;

    @Schema(name = "x", description = "스티커 X 좌표(px)", example = "120", requiredMode = Schema.RequiredMode.REQUIRED)
    private List<Integer> x;

    @Schema(name = "y", description = "스티커 Y 좌표(px)", example = "240", requiredMode = Schema.RequiredMode.REQUIRED)
    private List<Integer> y;
}
