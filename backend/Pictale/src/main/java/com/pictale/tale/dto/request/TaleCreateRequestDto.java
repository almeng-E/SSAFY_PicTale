package com.pictale.tale.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@Schema(description = "그림책 생성 요청 DTO")
public class TaleCreateRequestDto {

    @Schema(description = "그림책을 생성할 시나리오 ID", example = "10", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long scenarioId;

    public TaleCreateRequestDto(Long scenarioId) {
        this.scenarioId = scenarioId;
    }

}
