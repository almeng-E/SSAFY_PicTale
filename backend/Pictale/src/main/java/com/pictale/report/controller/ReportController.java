package com.pictale.report.controller;

import com.pictale.report.dto.request.RegistReportReqeustDto;
import com.pictale.report.dto.response.GetReportByTaleIdResponseDto;
import com.pictale.report.dto.response.GetReportResponseListDto;
import com.pictale.report.service.ReportService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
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
@Tag(name = "Report API", description = "신고 관련 API입니다.")
public class ReportController {
    private final ReportService reportService;

    @PostMapping
    @Operation(
            summary = "신고 등록",
            description = "사용자가 신고를 등록합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "신고 성공")
            }
    )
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
    @Operation(
            summary = "신고 목록 조회",
            description = "등록된 모든 신고를 조회합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "신고 목록 조회 성공")
            }
    )
    public ResponseEntity<List<GetReportResponseListDto>> getReports(){
        List<GetReportResponseListDto> reportLists = reportService.getReportList();
        return ResponseEntity.ok(reportLists);
    }

    @GetMapping("/{taleId}")
    @Operation(
            summary = "특정 동화의 신고 목록 조회",
            description = "taleId에 해당하는 동화의 모든 신고를 조회합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "신고 조회 성공")
            }
    )
    public ResponseEntity<List<GetReportByTaleIdResponseDto>> getReportByTaleId(
            @PathVariable Long taleId
    ){
        List<GetReportByTaleIdResponseDto> reportByTaleIdResponseDtos = reportService.getReportByTaleId(taleId);
        return ResponseEntity.ok(reportByTaleIdResponseDtos);
    }

    @DeleteMapping("/{taleId}")
    @Operation(
            summary = "신고처리(그림책 삭제)",
            description = "taleId에 해당하는 그림책의 모든 신고 삭제 및 해당 그림책 삭제",
            responses = {
                    @ApiResponse(responseCode = "200", description = "신고 조회 성공")
            }
    )
    public ResponseEntity<?> processReport(
            @PathVariable Long taleId
    ){
        reportService.deleteReport(taleId);
        return ResponseEntity.ok("신고 처리가 완료되었습니다.");
    }
}
