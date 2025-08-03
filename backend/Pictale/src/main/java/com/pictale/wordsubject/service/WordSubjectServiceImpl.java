package com.pictale.wordsubject.service;

import com.pictale.subject.domain.Subject;
import com.pictale.subject.repository.SubjectRepository;
import com.pictale.word.dto.response.WordResponseDto;
import com.pictale.wordgroup.dto.WordGroupResponseDto;
import com.pictale.wordsubject.domain.WordSubject;
import com.pictale.wordsubject.dto.WordSubjectResponseDto;
import com.pictale.wordsubject.repository.WordSubjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class WordSubjectServiceImpl implements WordSubjectService {

    private final WordSubjectRepository wordSubjectRepository;
    private final SubjectRepository subjectRepository;

    @Override
    @Transactional
    public WordSubjectResponseDto getWordsBySubjectId(Long subjectId) {
        Subject subject = subjectRepository.findById(subjectId)
                .orElseThrow(() -> new IllegalArgumentException("주제를 찾을 수 없습니다."));

        List<WordSubject> mappings = wordSubjectRepository.findAllBySubject_SubjectId(subjectId);

        List<WordResponseDto> words = mappings.stream()
                .map(ws -> new WordResponseDto(ws.getWord().getWordId(), ws.getWord().getWord(), WordGroupResponseDto.of(ws.getWord().getWordGroup())))
                .toList();

        return new WordSubjectResponseDto(subject.getSubjectId(), subject.getSubjectName(), words);
    }
}
