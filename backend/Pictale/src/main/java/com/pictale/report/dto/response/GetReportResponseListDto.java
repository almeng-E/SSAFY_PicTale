package com.pictale.report.dto.response;

import com.pictale.report.domain.Report;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class GetReportResponseListDto {
    private Long reportId;
    private Long taleId;
    private String userEmail;
    private String reportText;
    private Long reportContentId;
    public static GetReportResponseListDto of(Report report) {
        return new GetReportResponseListDto(
                report.getId(),
                report.getTale().getTaleId(),
                report.getUser().getEmail(),
                report.getReportText(),
                report.getReportContent().getId()
        );
    }
}
