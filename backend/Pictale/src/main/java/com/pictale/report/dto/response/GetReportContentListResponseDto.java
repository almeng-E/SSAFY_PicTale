package com.pictale.report.dto.response;

import com.pictale.report.domain.ReportContents;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "신고 사유 목록 응답 DTO")
public class GetReportContentListResponseDto {

    @Schema(name = "reportContentId", description = "신고 사유 ID", example = "3")
    private Long reportContentId;

    @Schema(name = "reportContent", description = "신고 사유 내용", example = "욕설 및 비속어 사용")
    private String reportContent;

    public static GetReportContentListResponseDto of(ReportContents reportContents) {
        return new GetReportContentListResponseDto(
                reportContents.getId(),
                reportContents.getName()
        );
    }
}
