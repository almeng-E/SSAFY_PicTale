package com.pictale.report.dto.response;

import com.pictale.report.domain.Report;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "신고 목록 응답 DTO")
public class GetReportResponseListDto {

    @Schema(name = "reportId", description = "신고 ID", example = "101")
    private Long reportId;

    @Schema(name = "taleId", description = "신고 대상 동화 ID", example = "42")
    private Long taleId;

    @Schema(name = "userEmail", description = "신고한 사용자 이메일", example = "test@test.com")
    private String userEmail;

    @Schema(name = "reportText", description = "신고 내용", example = "부적절한 표현이 포함되어 있습니다.")
    private String reportText;

    @Schema(name = "reportContentId", description = "신고 사유 ID", example = "3")
    private Long reportContentId;

    public static GetReportResponseListDto of(Report report) {
        return new GetReportResponseListDto(
                report.getId(),
                report.getTale().getTaleId(),
                report.getUser().getEmail(),
                report.getReportText(),
                report.getReportContent().getId()
        );
    }
}
