package com.pictale.report.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "신고 등록 요청 DTO")
public class RegistReportReqeustDto {

    @Schema(name = "taleId", description = "신고 대상 동화 ID", example = "42", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long taleId;

    @Schema(name = "reportText", description = "신고 내용", example = "부적절한 표현이 포함되어 있습니다.", requiredMode = Schema.RequiredMode.REQUIRED)
    private String reportText;

    @Schema(name = "reportContentId", description = "신고 사유 ID", example = "3", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long reportContentId;
}