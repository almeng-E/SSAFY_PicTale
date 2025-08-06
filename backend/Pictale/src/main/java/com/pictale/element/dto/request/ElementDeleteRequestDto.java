package com.pictale.element.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
public class ElementDeleteRequestDto {

    @NotNull(message = "문장요소 ID는 필수입니다.")
    private Long elementId;

}
