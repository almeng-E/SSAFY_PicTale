package com.pictale.report.service;

import com.pictale.report.dto.response.GetReportContentListResponseDto;

import java.util.List;

public interface ReportContentService {
    List<GetReportContentListResponseDto> getReportContents();
}
