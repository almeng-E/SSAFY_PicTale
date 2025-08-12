package com.pictale.bookmark.dto.response;

import com.pictale.tale.domain.Tale;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
@Schema(description = "북마크된 동화 목록 응답 DTO")
public class BookmarkedListResponseDto {

    @Schema(description = "동화 제목", example = "아기돼지 삼형제")
    private String taleTitle;

    @Schema(description = "동화 표지 이미지 URL", example = "https://example.com/image.jpg")
    private String taleCover;

    @Schema(description = "공개 여부", example = "true")
    private Boolean publish;

    @Schema(description = "동화 요약", example = "세 마리 아기 돼지가 각자 집을 짓는 이야기")
    private String taleSummary;

    @Schema(description = "동화 작성일", example = "2025-08-01T12:34:56")
    private LocalDateTime taleDate;

    @Schema(description = "주제 이름", example = "동화")
    private String subjectName;

    @Schema(description = "작성자 닉네임", example = "story_writer")
    private String nickname;

    @Schema(description = "동화 ID", example = "1")
    private Long taleId;

    public static BookmarkedListResponseDto of(Tale tale) {
        return new BookmarkedListResponseDto(
                tale.getTaleTitle(),
                tale.getTaleCover(),
                tale.getPublish(),
                tale.getTaleSummary(),
                tale.getTaleDate(),
                tale.getSubject().getSubjectName(),
                tale.getUser().getNickname(),
                tale.getTaleId()
        );
    }
}
