package com.pictale.subject.dto.response;

import com.pictale.subject.domain.Subject;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
@Schema(description = "주제 응답 DTO")
public class SubjectResponseDto {

    @Schema(name = "subjectId", description = "주제 ID", example = "1")
    private final Long subjectId;

    @Schema(name = "subjectName", description = "주제 이름", example = "일상")
    private final String subjectName;

    public static SubjectResponseDto of(final Subject subject){
        return new SubjectResponseDto(
                subject.getSubjectId(),
                subject.getSubjectName()
        );
    }
}
