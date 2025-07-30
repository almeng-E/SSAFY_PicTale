package com.pictale.subject;

import com.pictale.subject.dto.SubjectResponseDto;
import com.pictale.subject.service.SubjectService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@Transactional(readOnly = true) // 읽기만
class SubjectServiceIntegrationTest {

    @Autowired
    private SubjectService subjectService;

    @Test
    @DisplayName("실제 MySQL DB에서 주제를 모두 조회한다.")
    void getSubjects_fromDb() {
        // when
        List<SubjectResponseDto> subjects = subjectService.getAllSubjects();

        // then
        assertThat(subjects).hasSize(5);
        assertThat(subjects).extracting("subjectName")
                .containsExactlyInAnyOrder("일상", "자연", "판타지", "과학·기술", "모험");
    }
}
