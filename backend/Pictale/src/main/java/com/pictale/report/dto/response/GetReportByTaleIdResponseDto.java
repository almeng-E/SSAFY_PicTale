package com.pictale.report.dto.response;

import com.pictale.report.domain.Report;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class GetReportByTaleIdResponseDto {
    private String userEmail;
    private Long reportContentId;
    private String reportContent;

    public static GetReportByTaleIdResponseDto of(Report report){
        return new GetReportByTaleIdResponseDto(
                report.getUser().getEmail(),
                report.getReportContent().getId(),
                report.getReportText()
        );
    }
}
