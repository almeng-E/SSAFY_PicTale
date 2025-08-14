package com.pictale.report.service;

import com.pictale.report.dto.request.RegistReportReqeustDto;
import com.pictale.report.dto.response.GetReportByTaleIdResponseDto;
import com.pictale.report.dto.response.GetReportResponseListDto;

import java.util.List;

public interface ReportService {
    void registReport(String email, RegistReportReqeustDto registReportReqeustDto);
    List<GetReportResponseListDto> getReportList();
    List<GetReportByTaleIdResponseDto> getReportByTaleId(Long taleId);
    void deleteReport(Long taleId);
}
