package com.pictale.subject;

import com.pictale.common.exception.NotFoundException;
import com.pictale.subject.domain.Subject;
import com.pictale.subject.dto.response.SubjectResponseDto;
import com.pictale.subject.repository.SubjectRepository;
import com.pictale.subject.service.SubjectServiceImpl;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.BDDMockito.given;

@ExtendWith(MockitoExtension.class)
class SubjectServiceImplTest {

    @InjectMocks
    private SubjectServiceImpl subjectServiceImpl;

    @Mock
    private SubjectRepository subjectRepository;

    @DisplayName("모든 주제를 조회한다.")
    @Test
    void getAllSubjects() {
        // given
        List<Subject> subjects = List.of(
                new Subject(1L, "일상"),
                new Subject(2L, "자연")
        );
        given(subjectRepository.findAll()).willReturn(subjects);

        // when
        List<SubjectResponseDto> result = subjectServiceImpl.getAllSubjects();

        // then
        assertThat(result).hasSize(2);
        assertThat(result.get(0).getSubjectId()).isEqualTo(1L);
        assertThat(result.get(0).getSubjectName()).isEqualTo("일상");
        assertThat(result.get(1).getSubjectId()).isEqualTo(2L);
        assertThat(result.get(1).getSubjectName()).isEqualTo("자연");
    }

    @Test
    void getSubjectById_success() {
        given(subjectRepository.findById(3L))
                .willReturn(Optional.of(new Subject(3L, "판타지")));

        SubjectResponseDto result = subjectServiceImpl.getSubjectById(3L);

        assertThat(result.getSubjectName()).isEqualTo("판타지");
    }

    @Test
    @DisplayName("존재하지 않는 ID로 조회 시 NotFoundException이 발생한다.")
    void getSubjectById_notFound() {
        // given
        Long invalidId = 999L;
        given(subjectRepository.findById(invalidId)).willReturn(Optional.empty());

        // when & then
        assertThatThrownBy(() -> subjectServiceImpl.getSubjectById(invalidId))
                .isInstanceOf(NotFoundException.class)
                .hasMessageContaining("주제");
    }

}
