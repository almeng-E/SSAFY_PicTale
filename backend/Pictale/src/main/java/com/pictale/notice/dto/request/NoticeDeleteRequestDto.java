package com.pictale.notice.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class NoticeDeleteRequestDto {
    @Schema(description = "알림 번호", example = "1")
    @NotNull(message = "알림 번호를 입력해주세요")
    private Long noticeId;
}
