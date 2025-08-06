package com.pictale.element.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class ElementUpdateRequestDto {

    @NotNull(message = "문장요소 ID는 필수입니다.")
    private Long elementId;

    @NotNull(message = "순서 값은 필수입니다.")
    @Min(value = 1, message = "순서는 1 이상이어야 합니다.")
    private Long wordSeq;

}
