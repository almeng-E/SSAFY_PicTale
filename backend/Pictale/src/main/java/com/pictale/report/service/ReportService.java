package com.pictale.report.service;

import com.pictale.report.dto.request.DoReportReqeustDto;
import com.pictale.report.dto.response.GetReportByTaleId;
import com.pictale.report.dto.response.GetReportResponseListDto;

import java.util.List;

public interface ReportService {
    void doReport(String email, DoReportReqeustDto doReportReqeustDto);
    List<GetReportResponseListDto> getReportList();
    List<GetReportByTaleId> getReportByTaleId(Long taleId);
}
