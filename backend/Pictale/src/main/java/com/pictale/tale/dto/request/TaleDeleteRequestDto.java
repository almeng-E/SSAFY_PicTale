package com.pictale.tale.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@Schema(description = "그림책 삭제 요청 DTO")
public class TaleDeleteRequestDto {

    @Schema(description = "삭제할 그림책 ID", example = "5", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long taleId;

    public TaleDeleteRequestDto(Long taleId) {
        this.taleId = taleId;
    }
}
