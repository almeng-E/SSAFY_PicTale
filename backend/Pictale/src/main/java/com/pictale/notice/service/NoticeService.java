package com.pictale.notice.service;

import com.pictale.notice.domain.Notice;
import com.pictale.notice.dto.request.NoticeCreateRequestDto;
import com.pictale.notice.dto.request.NoticeDeleteRequestDto;
import com.pictale.notice.dto.response.NoticeResponseDto;

import java.util.List;

public interface NoticeService {
    Notice createNotice(NoticeCreateRequestDto request);
    NoticeResponseDto getNotice(Long id);
    List<NoticeResponseDto> searchNotices(String recipientEmail, String text);
    List<NoticeResponseDto> getNotice(String recipientEmail);
    void deleteNotice(NoticeDeleteRequestDto noticeDeleteRequestDto, String userEmail);

}
