package com.pictale.element.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "문장 요소 삭제 요청 DTO")
public class ElementDeleteRequestDto {

    @Schema(description = "삭제할 요소 ID", example = "10", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "문장요소 ID는 필수입니다.")
    private Long elementId;

}
