package com.pictale.notice.dto.response;

import com.pictale.notice.domain.Notice;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.time.LocalDateTime;

@Getter
@RequiredArgsConstructor
public class NoticeResponseDto {
    private final Long noticeId;
    private final String noticeText;
    private final String userEmail;
    private final LocalDateTime noticeTime;

    public NoticeResponseDto of(final Notice notice){
        return new NoticeResponseDto(
                notice.getNoticeId(),
                notice.getNoticeText(),
                notice.getUser().getEmail(),
                notice.getNoticeTime()
                );
    }
}
