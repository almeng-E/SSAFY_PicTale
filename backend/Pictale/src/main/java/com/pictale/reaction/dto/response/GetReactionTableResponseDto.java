package com.pictale.reaction.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "반응 스티커판 응답 DTO")
public class GetReactionTableResponseDto {

    @Schema(name = "reactionTableUrl", description = "반응 테이블 이미지 URL", example = "https://example.com/reactions/table/42")
    private String reactionTableUrl;
}