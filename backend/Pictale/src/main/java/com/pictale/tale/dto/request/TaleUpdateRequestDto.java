package com.pictale.tale.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;

@Getter
@Schema(description = "그림책 수정 요청 DTO")
public class TaleUpdateRequestDto {

    @Schema(description = "수정할 그림책 ID", example = "5", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long taleId;

    @Schema(description = "그림책 제목", example = "나의 첫 번째 모험", requiredMode = Schema.RequiredMode.REQUIRED)
    private String taleTitle;

    @Schema(description = "그림책 표지 이미지 URL", example = "https://example.com/cover.jpg")
    private String taleCover;

    @Schema(description = "그림책 공개 여부", example = "true")
    private Boolean publish;

    @Schema(description = "그림책 요약", example = "이 그림책은 주인공이 마을을 여행하는 이야기입니다.")
    private String taleSummary;

    @Schema(description = "그림책 발행일 (yyyy-MM-dd)", example = "2025-08-11")
    private String taleDate;
}
