package com.pictale.element.dto.response;

import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
@Schema(description = "문장 요소 목록 응답 DTO")
public class ElementListResponseDto {

    @ArraySchema(
            schema = @Schema(implementation = ElementResponseDto.class, description = "문장에 포함된 요소 목록"),
            arraySchema = @Schema(description = "문장 요소 배열")
    )
    private List<ElementResponseDto> elements;
}
