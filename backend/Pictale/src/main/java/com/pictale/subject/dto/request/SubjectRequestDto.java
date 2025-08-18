package com.pictale.subject.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Schema(description = "주제 요청 DTO")
public class SubjectRequestDto {

    @Schema(name = "subjectId", description = "주제 ID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "주제 ID를 입력해주세요.")
    private final Long subjectId;

    @Schema(name = "subjectName", description = "주제 이름", example = "일상", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotBlank(message = "주제를 입력해주세요.")
    @Size(max = 50, message = "주제는 50자를 초과할 수 없습니다.")
    private final String subjectName;

}
