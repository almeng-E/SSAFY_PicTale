package com.pictale.subject.service;

import com.pictale.subject.domain.Subject;
import com.pictale.subject.dto.SubjectResponseDto;
import com.pictale.subject.repository.SubjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SubjectService {

    private final SubjectRepository subjectRepository;

    @Transactional
    public List<SubjectResponseDto> getAllSubjects(){
        final List<Subject> subjects = subjectRepository.findAll();
        return subjects.stream()
                .map(SubjectResponseDto::of)
                .toList();
    }

}
