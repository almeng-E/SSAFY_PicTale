package com.pictale.report.controller;

import com.pictale.report.dto.request.RegistReportReqeustDto;
import com.pictale.report.dto.response.GetReportByTaleIdResponseDto;
import com.pictale.report.dto.response.GetReportResponseListDto;
import com.pictale.report.service.ReportService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/reports")
@AllArgsConstructor
public class ReportController {
    private final ReportService reportService;

    @PostMapping
    public ResponseEntity<String> doReport(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody RegistReportReqeustDto registReportReqeustDto
            ){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("인증된 사용자가 아닙니다.");
        }
        reportService.registReport(userDetails.getUsername(), registReportReqeustDto);

        return ResponseEntity.ok("신고가 완료되었습니다.");
    }

    @GetMapping
    public ResponseEntity<List<GetReportResponseListDto>> getReports(){
        List<GetReportResponseListDto> reportLists = reportService.getReportList();
        return ResponseEntity.ok(reportLists);
    }

    @GetMapping("/{taleId}")
    public ResponseEntity<List<GetReportByTaleIdResponseDto>> getReportByTaleId(
            @PathVariable Long taleId
    ){
        List<GetReportByTaleIdResponseDto> reportByTaleIdResponseDtos = reportService.getReportByTaleId(taleId);
        return ResponseEntity.ok(reportByTaleIdResponseDtos);
    }
}
