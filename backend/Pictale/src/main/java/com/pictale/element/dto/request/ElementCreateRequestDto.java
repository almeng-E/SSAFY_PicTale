package com.pictale.element.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.lang.Nullable;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class ElementCreateRequestDto {

    @NotNull(message = "문장 ID는 필수입니다.")
    private Long sentenceId;

    @NotNull(message = "단어 ID는 필수입니다.")
    private Long wordId;

    @Nullable
    private Long wordImgId;

}
