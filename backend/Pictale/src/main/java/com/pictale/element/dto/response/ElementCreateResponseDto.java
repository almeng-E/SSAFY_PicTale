package com.pictale.element.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.lang.Nullable;

@Getter
@AllArgsConstructor
public class ElementCreateResponseDto {
    private Long elementId;

    private String message;

    private Long wordId;

    private String wordName;

    @Nullable
    private String wordImageUrl;
}
