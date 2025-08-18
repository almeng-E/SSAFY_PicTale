package com.pictale.element.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.lang.Nullable;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "문장 요소 생성 요청 DTO")
public class ElementCreateRequestDto {

    @Schema(description = "문장 ID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "문장 ID는 필수입니다.")
    private Long sentenceId;

    @Schema(description = "단어 ID", example = "245", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "단어 ID는 필수입니다.")
    private Long wordId;

    @Schema(description = "단어 이미지 ID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    @Nullable
    private Long wordImgId;

}
