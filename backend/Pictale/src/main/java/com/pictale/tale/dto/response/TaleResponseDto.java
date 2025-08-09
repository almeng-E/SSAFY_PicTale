package com.pictale.tale.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
@RequiredArgsConstructor()
public class TaleResponseDto {
    private Long taleId;
    private String taleTitle;
    private String taleCover;
    private Boolean publish;
    private String taleSummary;
    private LocalDateTime taleDate;
    private String subjectName;
    private String nickname;
}
