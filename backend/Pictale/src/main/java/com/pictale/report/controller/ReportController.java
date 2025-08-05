package com.pictale.report.controller;

import com.pictale.report.dto.request.DoReportReqeustDto;
import com.pictale.report.service.ReportService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/reports")
@AllArgsConstructor
public class ReportController {
    private final ReportService reportService;

    @PostMapping
    public ResponseEntity<?> doReport(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody DoReportReqeustDto doReportReqeustDto
            ){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("인증된 사용자가 아닙니다.");
        }
        reportService.doReport(userDetails.getUsername(),doReportReqeustDto);

        return ResponseEntity.ok("신고가 완료되었습니다.");
    }

    @GetMapping
    public ResponseEntity<?> getReports(){
        return ResponseEntity.ok(reportService.getReportList());
    }

    @GetMapping("/{taleId}")
    public ResponseEntity<?> getReportByTaleId(
            @PathVariable Long taleId
    ){
        return ResponseEntity.ok(reportService.getReportByTaleId(taleId));
    }
}
