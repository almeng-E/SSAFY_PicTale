package com.pictale.report.controller;

import com.pictale.report.dto.response.GetReportContentListResponseDto;
import com.pictale.report.service.ReportContentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/report-contents")
@AllArgsConstructor
@Tag(name = "Report Content API", description = "신고 내용 카테고리 관련 API입니다.")
public class ReportContentController {
    private final ReportContentService reportContentService;

    @GetMapping
    @Operation(
            summary = "신고 내용 카테고리 목록 조회",
            description = "모든 신고 내용 카테고리를 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "카테고리 목록 조회 성공",
                            content = @Content(
                                    mediaType = "application/json",
                                    schema = @Schema(implementation = String.class) // 실제 DTO 타입으로 교체 가능
                            )
                    )
            }
    )
    public ResponseEntity<List<GetReportContentListResponseDto>> getReportContent(){
        return ResponseEntity.ok(reportContentService.getReportContents());
    }

}
