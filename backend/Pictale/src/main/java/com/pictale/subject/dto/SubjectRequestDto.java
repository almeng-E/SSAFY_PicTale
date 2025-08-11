package com.pictale.subject.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class SubjectRequestDto {

    @NotNull(message = "주제 ID를 입력해주세요.")
    private final Long subjectId;

    @NotBlank(message = "주제를 입력해주세요.")
    @Size(max = 50, message = "주제는 50자를 초과할 수 없습니다.")
    private final String subjectName;

}
