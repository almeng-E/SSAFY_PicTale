package com.pictale.element.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "문장 요소 순서 수정 요청 DTO")
public class ElementUpdateRequestDto {

    @Schema(description = "요소 ID", example = "10", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "문장요소 ID는 필수입니다.")
    private Long elementId;

    @Schema(description = "변경할 요소 순서", example = "2", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "순서 값은 필수입니다.")
    @Min(value = 1, message = "순서는 1 이상이어야 합니다.")
    private Long wordSeq;

}
