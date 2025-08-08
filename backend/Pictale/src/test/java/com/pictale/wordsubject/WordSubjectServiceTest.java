package com.pictale.wordsubject;

import com.pictale.subject.domain.Subject;
import com.pictale.subject.repository.SubjectRepository;
import com.pictale.word.domain.Word;
import com.pictale.word.repository.WordRepository;
import com.pictale.wordgroup.domain.WordGroup;
import com.pictale.wordsubject.domain.WordSubject;
import com.pictale.wordsubject.domain.WordSubjectId;
import com.pictale.wordsubject.dto.WordSubjectResponseDto;
import com.pictale.wordsubject.repository.WordSubjectRepository;
import com.pictale.wordsubject.service.WordSubjectServiceImpl;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

class WordSubjectServiceTest {

    private final WordSubjectRepository wordSubjectRepository = mock(WordSubjectRepository.class);
    private final WordRepository wordRepository = mock(WordRepository.class);
    private final SubjectRepository subjectRepository = mock(SubjectRepository.class);

    private final WordSubjectServiceImpl wordSubjectService =
            new WordSubjectServiceImpl(wordSubjectRepository,  subjectRepository);

    @Test
    @DisplayName("subjectId로 단어 목록 조회 성공")
    void getWordsBySubjectId_success() {
        // given
        Long subjectId = 7L;
        Subject subject = new Subject(subjectId, "모험");

        WordGroup group1 = new WordGroup(1L, "자연");
        WordGroup group2 = new WordGroup(2L, "상상");

        Word word1 = new Word(10L, "용", group1);
        Word word2 = new Word(20L, "보물", group2);

        WordSubject ws1 = new WordSubject(new WordSubjectId(10L, 7L), word1, subject);
        WordSubject ws2 = new WordSubject(new WordSubjectId(20L, 7L), word2, subject);

        when(subjectRepository.findById(subjectId)).thenReturn(Optional.of(subject));
        when(wordSubjectRepository.findAllBySubject_SubjectId(subjectId))
                .thenReturn(List.of(ws1, ws2));

        // when
        WordSubjectResponseDto result = wordSubjectService.getWordsBySubjectId(subjectId);

        // then
        assertThat(result.getSubjectId()).isEqualTo(subjectId);
        assertThat(result.getSubjectName()).isEqualTo("모험");
        assertThat(result.getWords()).hasSize(2);
        assertThat(result.getWords().get(0).getWord()).isEqualTo("용");
        assertThat(result.getWords().get(1).getWord()).isEqualTo("보물");

        verify(subjectRepository).findById(subjectId);
        verify(wordSubjectRepository).findAllBySubject_SubjectId(subjectId);
    }
}
