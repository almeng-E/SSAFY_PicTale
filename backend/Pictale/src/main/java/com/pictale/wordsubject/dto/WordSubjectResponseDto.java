package com.pictale.wordsubject.dto;

import com.pictale.word.dto.response.WordResponseDto;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
public class WordSubjectResponseDto {

    private Long subjectId;
    private String subjectName;
    private List<WordResponseDto> words;
}

