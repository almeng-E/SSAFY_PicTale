package com.pictale.wordimage.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

@Getter
@NoArgsConstructor
@Schema(description = "단어 이미지 등록 요청 DTO")
public class WordImageRegistRequestDto {

    @Schema(description = "단어 ID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "단어 ID는 필수입니다.")
    private Long wordId;

    @Schema(description = "등록할 이미지 파일", requiredMode = Schema.RequiredMode.REQUIRED, type = "string", format = "binary")
    @NotNull(message = "이미지 파일은 필수입니다.")
    private MultipartFile file;
}
