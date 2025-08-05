package com.pictale.bookmark.dto.response;

import com.pictale.tale.domain.Tale;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
public class BookmarkedListResponseDto {
    private String taleTitle;
    private String taleCover;
    private Boolean publish;
    private String taleSummary;
    private LocalDateTime taleDate;
    private String subjectName;
    private String nickname;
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
