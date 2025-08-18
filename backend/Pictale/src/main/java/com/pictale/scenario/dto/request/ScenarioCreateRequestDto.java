package com.pictale.scenario.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "시나리오 생성 요청 DTO")
public class ScenarioCreateRequestDto {

    @Schema(description = "주제 ID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "subjectId는 필수입니다.")
    private Long subjectId;

}
