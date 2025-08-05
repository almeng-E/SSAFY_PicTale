package com.pictale.report.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class DoReportReqeustDto {
    private Long taleId;
    private String reportText;
    private Long reportContentId;
}
