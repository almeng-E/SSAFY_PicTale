package com.pictale.tale.dto;

import lombok.*;
import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
@RequiredArgsConstructor()
public class TaleListResponseDto {
    private String taleTitle;
    private String taleCover;
    private Boolean publish;
    private String taleSummary;
    private LocalDateTime taleDate;
    private String subjectName;
    private String nickname;
}
