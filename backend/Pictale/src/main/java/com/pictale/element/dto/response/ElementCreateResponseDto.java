package com.pictale.element.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.lang.Nullable;

@Getter
@AllArgsConstructor
@Schema(description = "문장 요소 생성 응답 DTO")
public class ElementCreateResponseDto {

    @Schema(description = "문장 요소 ID", example = "101")
    private Long elementId;

    @Schema(description = "생성 결과 메시지", example = "문장 요소가 성공적으로 생성되었습니다.")
    private String message;

    @Schema(description = "단어 ID", example = "204")
    private Long wordId;

    @Schema(description = "단어 이름", example = "임금님")
    private String wordName;

    @Nullable
    @Schema(description = "단어 이미지 URL", example = "https://example.com/images/apple.png")
    private String wordImageUrl;
}
