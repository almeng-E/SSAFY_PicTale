package com.pictale.scenario.dto.response;

import com.pictale.scene.dto.response.SceneResponseDto;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
@Schema(description = "시나리오 상세 조회 응답 DTO")
public class ScenarioResponseDto {

    @Schema(description = "시나리오 ID", example = "1")
    private Long scenarioId;

    @Schema(description = "시나리오 이름", example = "여름 방학 대모험")
    private String scenarioName;

    @Schema(description = "주제 이름", example = "일상")
    private String subjectName;

    @Schema(description = "장면 목록")
    private List<SceneResponseDto> scenes;

}