package com.pictale.wordgroup;

import com.pictale.common.exception.NotFoundException;
import com.pictale.wordgroup.dto.response.WordGroupResponseDto;
import com.pictale.wordgroup.service.WordGroupServiceImpl;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static org.assertj.core.api.Assertions.*;

@SpringBootTest
@Transactional(readOnly = true) // 데이터 변경 없으면 readOnly로!
class WordGroupServiceIntegrationTest {

    @Autowired
    private WordGroupServiceImpl wordGroupService;

    @Test
    @DisplayName("실제 DB에서 전체 단어 그룹을 조회한다.")
    void getAllWordGroup_fromDb() {
        // when
        List<WordGroupResponseDto> result = wordGroupService.getAllWordGroup();

        // then
        assertThat(result).isNotEmpty();
        assertThat(result).extracting("wordGroup")
                .contains("등장인물", "감정", "사물", "행동");
    }

    @Test
    @DisplayName("실제 DB에서 단어 그룹 ID로 단건 조회한다.")
    void getWordGroupById_fromDb() {
        // given
        Long id = 2L; // 예: 감정

        // when
        WordGroupResponseDto result = wordGroupService.getWordGroupById(id);

        // then
        assertThat(result.getWordGroupId()).isEqualTo(2L);
        assertThat(result.getWordGroup()).isEqualTo("감정");
    }

    @Test
    @DisplayName("존재하지 않는 ID로 조회 시 NotFoundException 발생")
    void getWordGroupById_notFound() {
        // given
        Long invalidId = 9999L;

        // when & then
        assertThatThrownBy(() -> wordGroupService.getWordGroupById(invalidId))
                .isInstanceOf(NotFoundException.class)
                .hasMessageContaining("잘못된 입력");
    }
}
