package com.pictale.subject.controller;

import com.pictale.subject.dto.SubjectResponseDto;
import com.pictale.subject.service.SubjectService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/subjects")
public class SubjectController {

    private final SubjectService subjectService;

    @GetMapping
    public ResponseEntity<List<SubjectResponseDto>> getSubjects(){
        final List<SubjectResponseDto> subjectResponseDtos = subjectService.getAllSubjects();
        return ResponseEntity.ok(subjectResponseDtos);
    }

    @GetMapping("/{subjectId}")
    public ResponseEntity<SubjectResponseDto> getSubject(@PathVariable Long subjectId) {
        return ResponseEntity.ok(subjectService.getSubjectById(subjectId));
    }

}
