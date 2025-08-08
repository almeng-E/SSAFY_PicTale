package com.pictale.place;

import com.pictale.common.exception.NotFoundException;
import com.pictale.place.dto.response.PlaceResponseDto;
import com.pictale.place.service.PlaceServiceImpl;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@SpringBootTest
@Transactional(readOnly = true)
class PlaceServiceIntegrationTest {

    @Autowired
    private PlaceServiceImpl placeServiceImpl;

    @Test
    @DisplayName("실제 DB에서 모든 장소를 조회한다.")
    void getAllPlaces_fromDb() {
        // when
        List<PlaceResponseDto> places = placeServiceImpl.getAllPlaces();

        // then
        assertThat(places).isNotEmpty();
        assertThat(places).extracting("placeNameKr")
                .contains("집", "바닷속", "해적선"); // 💡 실제 DB에 맞게 조정
    }

    @Test
    @DisplayName("실제 DB에서 subjectId로 장소를 조회한다.")
    void getPlacesBySubjectId_fromDb() {
        // given
        Long subjectId = 1L;

        // when
        List<PlaceResponseDto> places = placeServiceImpl.getPlacesBySubjectId(subjectId);

        // then
        assertThat(places).isNotEmpty();
        assertThat(places).allSatisfy(place ->
                assertThat(place.getSubject().getSubjectId()).isEqualTo(subjectId)
        );
    }

    @Test
    @DisplayName("실제 DB에서 placeId로 장소를 조회한다.")
    void getPlaceById_fromDb() {
        // given
        Long placeId = 3L;

        // when
        PlaceResponseDto place = placeServiceImpl.getPlaceById(placeId);

        // then
        assertThat(place.getPlaceId()).isEqualTo(3L);
        assertThat(place.getPlaceNameKr()).isEqualTo("도서관"); // 💡 실제 데이터와 맞춰야 함
    }

    @Test
    @DisplayName("존재하지 않는 ID로 조회 시 NotFoundException이 발생한다.")
    void getPlaceById_notFound() {
        // given
        Long nonExistentId = 9999L;

        // when & then
        assertThatThrownBy(() -> placeServiceImpl.getPlaceById(nonExistentId))
                .isInstanceOf(NotFoundException.class)
                .hasMessageContaining("잘못된 입력"); // 또는 ErrorCode.INVALID_INPUT_VALUE 메시지 확인
    }
}
