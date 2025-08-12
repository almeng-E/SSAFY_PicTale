package com.pictale.wordimage.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@Schema(description = "단어 이미지 삭제 요청 DTO")
public class WordImageDeleteRequestDto {

    @Schema(description = "삭제할 단어 이미지 ID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "단어 이미지 ID는 필수입니다.")
    private Long wordImageId;
}
