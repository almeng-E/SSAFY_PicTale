package com.pictale.wordimage.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class WordImageDeleteRequestDto {

    @NotNull(message = "단어 이미지 ID는 필수입니다.")
    private Long wordImageId;

}
