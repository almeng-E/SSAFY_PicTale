package com.pictale.report.dto.response;

import com.pictale.report.domain.Report;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "특정 동화의 신고 응답 DTO")
public class GetReportByTaleIdResponseDto {

    @Schema(name = "userEmail", description = "신고한 사용자 이메일", example = "test@test.com")
    private String userEmail;

    @Schema(name = "reportContentId", description = "신고 사유 ID", example = "3")
    private Long reportContentId;

    @Schema(name = "reportContent", description = "신고 내용", example = "부적절한 표현이 포함되어 있습니다.")
    private String reportContent;

    public static GetReportByTaleIdResponseDto of(Report report){
        return new GetReportByTaleIdResponseDto(
                report.getUser().getEmail(),
                report.getReportContent().getId(),
                report.getReportText()
        );
    }
}
