package com.pictale.bookmark.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "북마크 요청 DTO")
public class BookmarkRequestDto {

    @Schema(description = "북마크할 동화 ID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long taleId;
}
