package com.pictale.element.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
public class ElementListResponseDto {
    private List<ElementResponseDto> elements;
}
