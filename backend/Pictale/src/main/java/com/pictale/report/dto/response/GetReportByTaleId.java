package com.pictale.report.dto.response;

import com.pictale.report.domain.Report;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class GetReportByTaleId {
    private String userEmail;
    private Long reportContentId;
    private String reportContent;

    public static GetReportByTaleId of(Report report){
        return new GetReportByTaleId(
                report.getUser().getEmail(),
                report.getReportContent().getId(),
                report.getReportText()
        );
    }
}
