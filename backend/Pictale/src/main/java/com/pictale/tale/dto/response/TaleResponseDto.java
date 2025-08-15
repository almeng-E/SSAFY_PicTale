package com.pictale.tale.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
@RequiredArgsConstructor()
@Schema(description = "그림책 단일 조회 응답 DTO")
public class TaleResponseDto {

    @Schema(description = "그림책 ID", example = "10")
    private Long taleId;

    @Schema(description = "그림책 제목", example = "바닷속 모험")
    private String taleTitle;

    @Schema(description = "그림책 표지 이미지 URL", example = "https://example.com/tale-cover.jpg")
    private String taleCover;

    @Schema(description = "커스텀 표지 이미지 URL", example = "https://example.com/custom-cover.jpg")
    private String customCover;

    @Schema(description = "그림책 공개 여부", example = "true")
    private Boolean publish;

    @Schema(description = "그림책 요약", example = "깊은 바닷속에서 펼쳐지는 신비한 모험 이야기입니다.")
    private String taleSummary;

    @Schema(description = "그림책 발행일", example = "2025-08-11T15:30:00")
    private LocalDateTime taleDate;

    @Schema(description = "주제명", example = "모험")
    private String subjectName;

    @Schema(description = "작성자 닉네임", example = "story_maker")
    private String nickname;

    @Schema(description = "작성자 이메일", example = "author@test.com")
    private String email;

}
