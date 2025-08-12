package com.pictale.notice.dto.response;

import com.pictale.notice.domain.Notice;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.time.LocalDateTime;

@Getter
@RequiredArgsConstructor
@Schema(description = "알림 응답 DTO")
public class NoticeResponseDto {
    @Schema(description = "알림 ID", example = "1")
    private final Long noticeId;

    @Schema(description = "알림 내용", example = "새로운 동화가 업로드되었습니다.")
    private final String noticeText;

    @Schema(description = "사용자 이메일", example = "test@test.com")
    private final String userEmail;

    @Schema(description = "알림 시간", example = "2025-08-10T14:30:00")
    private final LocalDateTime noticeTime;
    public static NoticeResponseDto of(final Notice notice){
        return new NoticeResponseDto(
                notice.getNoticeId(),
                notice.getNoticeText(),
                notice.getUser().getEmail(),
                notice.getNoticeTime()
                );
    }
}
