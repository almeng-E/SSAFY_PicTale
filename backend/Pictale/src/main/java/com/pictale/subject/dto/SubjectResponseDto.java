package com.pictale.subject.dto;

import com.pictale.subject.domain.Subject;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor()
public class SubjectResponseDto {

    private final Long subjectId;
    private final String subjectName;

    public static SubjectResponseDto of(final Subject subject){
        return new SubjectResponseDto(
                subject.getSubjectId(),
                subject.getSubjectName()
        );
    }
}
