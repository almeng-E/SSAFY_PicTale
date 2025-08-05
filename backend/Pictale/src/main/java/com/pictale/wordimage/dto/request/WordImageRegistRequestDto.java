package com.pictale.wordimage.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

@Getter
@NoArgsConstructor
public class WordImageRegistRequestDto {

    @NotNull(message = "단어 ID는 필수입니다.")
    private Long wordId;

    @NotNull(message = "이미지 파일은 필수입니다.")
    private MultipartFile file;
}
