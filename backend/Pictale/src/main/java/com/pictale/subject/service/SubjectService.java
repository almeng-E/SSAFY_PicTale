package com.pictale.subject.service;

import com.pictale.subject.dto.response.SubjectResponseDto;

import java.util.List;

public interface SubjectService {
    List<SubjectResponseDto> getAllSubjects();
    SubjectResponseDto getSubjectById(Long id);
}
