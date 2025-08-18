package com.pictale.reaction.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "반응 테이블 요청 DTO")
public class GetReactionTableRequestDto {

    @Schema(name = "taleId", description = "반응 테이블을 조회할 동화 ID", example = "2", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long taleId;
}
