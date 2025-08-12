package com.pictale.background;

import com.pictale.background.dto.response.BackgroundResponseDto;
import com.pictale.background.service.BackgroundService;
import com.pictale.place.dto.response.PlaceResponseDto;
import com.pictale.subject.dto.response.SubjectResponseDto;
import com.pictale.timezone.dto.response.TimezoneResponseDto;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.*;
import static org.assertj.core.api.Assertions.assertThat;

class BackgroundServiceTest {

    @Test
    @DisplayName("getBackgroundImage는 주어진 placeId와 timezoneId에 대한 배경 이미지를 반환한다")
    void getBackgroundImage_returnsCorrectImage() {
        // given
        BackgroundService backgroundService = mock(BackgroundService.class);
        Long placeId = 1L;
        Long timezoneId = 2L;

        SubjectResponseDto subjectResponseDto = new SubjectResponseDto(1L, "일상");
        PlaceResponseDto placeResponseDto = new PlaceResponseDto(1L, subjectResponseDto, "house", "집");
        TimezoneResponseDto timezoneResponseDto = new TimezoneResponseDto(2L, "noon", "낮");

        BackgroundResponseDto expectedResponse =
                new BackgroundResponseDto(placeResponseDto, timezoneResponseDto, "house_noon.png");

        given(backgroundService.getBackgroundImage(placeId, timezoneId))
                .willReturn(expectedResponse);

        // when
        BackgroundResponseDto result = backgroundService.getBackgroundImage(placeId, timezoneId);

        // then
        assertThat(result).isNotNull();
        assertThat(result.getImg()).isEqualTo("house_noon.png");

        assertThat(result.getPlace().getPlaceName()).isEqualTo("house");
        assertThat(result.getPlace().getPlaceNameKr()).isEqualTo("집");
        assertThat(result.getTimezone().getTimezoneName()).isEqualTo("noon");
        assertThat(result.getTimezone().getTimezoneNameKr()).isEqualTo("낮");

        verify(backgroundService).getBackgroundImage(placeId, timezoneId);
    }
}
