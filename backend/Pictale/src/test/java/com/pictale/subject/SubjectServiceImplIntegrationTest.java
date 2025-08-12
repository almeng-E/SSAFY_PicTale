package com.pictale.subject;

import com.pictale.common.exception.NotFoundException;
import com.pictale.subject.dto.response.SubjectResponseDto;
import com.pictale.subject.service.SubjectServiceImpl;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@SpringBootTest
@Transactional(readOnly = true) // 읽기만
class SubjectServiceImplIntegrationTest {

    @Autowired
    private SubjectServiceImpl subjectServiceImpl;

    @Test
    @DisplayName("실제 MySQL DB에서 주제를 모두 조회한다.")
    void getSubjects_fromDb() {
        // when
        List<SubjectResponseDto> subjects = subjectServiceImpl.getAllSubjects();

        // then
        assertThat(subjects).hasSize(5);
        assertThat(subjects).extracting("subjectName")
                .containsExactlyInAnyOrder("일상", "자연", "판타지", "과학·기술", "모험");
    }

    @Test
    @DisplayName("실제 MySQL DB에서 주제를 ID로 조회한다.")
    void getSubjectById_fromDb() {
        // given
        Long subjectId = 3L;

        // when
        SubjectResponseDto subject = subjectServiceImpl.getSubjectById(subjectId);

        // then
        assertThat(subject.getSubjectId()).isEqualTo(3L);
        assertThat(subject.getSubjectName()).isEqualTo("판타지");
    }


    @Test
    @DisplayName("존재하지 않는 ID로 조회 시 NotFoundException이 발생한다.")
    void getSubjectById_notFound() {
        // given
        Long nonExistentId = 9999L;

        // when & then
        assertThatThrownBy(() -> subjectServiceImpl.getSubjectById(nonExistentId))
                .isInstanceOf(NotFoundException.class)
                .hasMessageContaining("주제");
    }


}
