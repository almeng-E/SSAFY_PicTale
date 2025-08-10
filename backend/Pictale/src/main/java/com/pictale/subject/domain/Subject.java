package com.pictale.subject.domain;

import com.pictale.subject.dto.request.SubjectRequestDto;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Getter
@Table(name = "subjects")
@AllArgsConstructor
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Subject {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "subject_id")
    private Long subjectId;

    @Column(name = "subject_name", nullable = false)
    private String subjectName;


    public static Subject of(SubjectRequestDto subjectRequestDto) {
        return new Subject(null, subjectRequestDto.getSubjectName());
    }

}
