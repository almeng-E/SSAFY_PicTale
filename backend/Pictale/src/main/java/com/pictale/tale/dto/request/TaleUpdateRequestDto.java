package com.pictale.tale.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Schema(description = "그림책 수정 요청 DTO")
public class TaleUpdateRequestDto {
    @Schema(description = "수정할 그림책 ID", example = "5", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long taleId;

    @Schema(description = "그림책 제목", example = "나의 첫 번째 모험", requiredMode = Schema.RequiredMode.REQUIRED)
    private String taleTitle;

    @Schema(description = "그림책 공개 여부", example = "true")
    private Boolean publish;
}
