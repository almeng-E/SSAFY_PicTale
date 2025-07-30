package com.pictale.place;

import com.pictale.common.exception.NotFoundException;
import com.pictale.place.domain.Place;
import com.pictale.place.dto.response.PlaceResponseDto;
import com.pictale.place.repository.PlaceRepository;
import com.pictale.place.service.PlaceServiceImpl;
import com.pictale.subject.domain.Subject;
import com.pictale.subject.dto.SubjectResponseDto;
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
class PlaceServiceImplTest {

    @InjectMocks
    private PlaceServiceImpl placeServiceImpl;

    @Mock
    private PlaceRepository placeRepository;

    @Test
    @DisplayName("모든 장소를 조회한다.")
    void getAllPlaces() {
        // given
        Subject subject = new Subject(1L, "일상");
        List<Place> places = List.of(
                new Place(1L, subject, "house", "집"),
                new Place(2L, subject, "kindergarden", "유치원")
        );
        given(placeRepository.findAll()).willReturn(places);

        // when
        List<PlaceResponseDto> result = placeServiceImpl.getAllPlaces();

        // then
        assertThat(result).hasSize(2);
        assertThat(result.get(0).getPlaceName()).isEqualTo("house");
        assertThat(result.get(0).getPlaceNameKr()).isEqualTo("집");
    }

    @Test
    @DisplayName("ID로 장소를 조회한다.")
    void getPlaceById_success() {
        // given
        Subject subject = new Subject(3L, "모험");
        Place place = new Place(10L, subject, "pirate-ship", "해적선");
        given(placeRepository.findById(10L)).willReturn(Optional.of(place));

        // when
        PlaceResponseDto result = placeServiceImpl.getPlaceById(10L);

        // then
        assertThat(result.getPlaceId()).isEqualTo(10L);
        assertThat(result.getPlaceNameKr()).isEqualTo("해적선");
        assertThat(result.getSubject().getSubjectName()).isEqualTo("모험");
    }

    @Test
    @DisplayName("존재하지 않는 ID로 장소를 조회하면 예외를 던진다.")
    void getPlaceById_notFound() {
        // given
        Long invalidId = 999L;
        given(placeRepository.findById(invalidId)).willReturn(Optional.empty());

        // when & then
        assertThatThrownBy(() -> placeServiceImpl.getPlaceById(invalidId))
                .isInstanceOf(NotFoundException.class)
                .hasMessageContaining("잘못된 입력");
    }

    @Test
    @DisplayName("subjectId로 장소를 조회한다.")
    void getPlacesBySubjectId() {
        // given
        Long subjectId = 2L;
        Subject subject = new Subject(subjectId, "자연");
        List<Place> places = List.of(
                new Place(5L, subject, "forest", "산/숲"),
                new Place(6L, subject, "sea", "바다")
        );
        given(placeRepository.findAllBySubject_SubjectId(subjectId)).willReturn(places);

        // when
        List<PlaceResponseDto> result = placeServiceImpl.getPlacesBySubjectId(subjectId);

        // then
        assertThat(result).hasSize(2);
        assertThat(result.get(0).getPlaceNameKr()).isEqualTo("산/숲");
        assertThat(result.get(1).getSubject().getSubjectName()).isEqualTo("자연");
    }
}
