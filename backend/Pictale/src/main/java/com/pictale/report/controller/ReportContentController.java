package com.pictale.report.controller;

import com.pictale.report.dto.response.GetReportContentListResponseDto;
import com.pictale.report.service.ReportContentService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/report-contents")
@AllArgsConstructor
public class ReportContentController {
    private final ReportContentService reportContentService;

    @GetMapping
    public ResponseEntity<List<GetReportContentListResponseDto>> getReportContent(){
        return ResponseEntity.ok(reportContentService.getReportContents());
    }

}
