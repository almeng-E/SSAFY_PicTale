package com.pictale.report.dto.response;

import com.pictale.report.domain.ReportContents;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class GetReportContentListResponseDto {
    private Long reportContentId;
    private String reportContent;

    public static GetReportContentListResponseDto of(ReportContents reportContents) {
        return new GetReportContentListResponseDto(
                reportContents.getId(),
                reportContents.getName()
        );
    }
}
