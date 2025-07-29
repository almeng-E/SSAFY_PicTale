package com.pictale.timezone;

import com.pictale.common.exception.NotFoundException;
import com.pictale.timezone.domain.Timezone;
import com.pictale.timezone.dto.TimezoneResponseDto;
import com.pictale.timezone.repository.TimezoneRepository;
import com.pictale.timezone.service.TimezoneService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.BDDMockito.*;

@ExtendWith(MockitoExtension.class)
class TimezoneServiceTest {

    @InjectMocks private TimezoneService timezoneService;
    @Mock private TimezoneRepository timezoneRepository;

    @Test
    void getAllTimezones() {
        given(timezoneRepository.findAll()).willReturn(List.of(
                new Timezone(1L, "noon", "점심"),
                new Timezone(2L, "evening", "저녁"),
                new Timezone(3L, "night", "밤")
        ));

        List<TimezoneResponseDto> result = timezoneService.getAllTimezones();

        assertThat(result).hasSize(3);
        assertThat(result).extracting("timezoneNameKr").contains("점심", "저녁", "밤");
    }

    @Test
    void getTimezoneById_success() {
        given(timezoneRepository.findById(3L)).willReturn(Optional.of(new Timezone(3L, "night", "밤")));

        TimezoneResponseDto result = timezoneService.getTimezoneById(3L);

        assertThat(result.getTimezoneName()).isEqualTo("night");
        assertThat(result.getTimezoneNameKr()).isEqualTo("밤");
    }

    @Test
    void getTimezoneById_notFound() {
        given(timezoneRepository.findById(999L)).willReturn(Optional.empty());

        assertThatThrownBy(() -> timezoneService.getTimezoneById(999L))
                .isInstanceOf(NotFoundException.class)
                .hasMessageContaining("잘못된 입력입니다.");
    }
}
