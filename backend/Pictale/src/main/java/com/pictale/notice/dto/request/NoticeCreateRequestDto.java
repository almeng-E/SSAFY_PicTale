package com.pictale.notice.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class NoticeCreateRequestDto {
    @NotBlank(message = "알림 내용은 비어 있을 수 없습니다.")
    @NotNull(message = "알림 내용을 입력해주세요")
    private String noticeText;

    @NotNull(message = "메일을 보낼 사람을 입력해주세요.")
    private String email;
}
