package com.pictale.timezone;

import com.pictale.common.exception.NotFoundException;
import com.pictale.timezone.domain.Timezone;
import com.pictale.timezone.dto.response.TimezoneResponseDto;
import com.pictale.timezone.repository.TimezoneRepository;
import com.pictale.timezone.service.TimezoneServiceImpl;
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
class TimezoneServiceImplTest {

    @InjectMocks private TimezoneServiceImpl timezoneServiceImpl;
    @Mock private TimezoneRepository timezoneRepository;

    @Test
    void getAllTimezones() {
        given(timezoneRepository.findAll()).willReturn(List.of(
                new Timezone(1L, "noon", "낮"),
                new Timezone(2L, "night", "밤")
        ));

        List<TimezoneResponseDto> result = timezoneServiceImpl.getAllTimezones();

        assertThat(result).hasSize(2);
        assertThat(result).extracting("timezoneNameKr").contains("낮",  "밤");
    }

    @Test
    void getTimezoneById_success() {
        given(timezoneRepository.findById(2L)).willReturn(Optional.of(new Timezone(2L, "night", "밤")));

        TimezoneResponseDto result = timezoneServiceImpl.getTimezoneById(2L);

        assertThat(result.getTimezoneName()).isEqualTo("night");
        assertThat(result.getTimezoneNameKr()).isEqualTo("밤");
    }

    @Test
    void getTimezoneById_notFound() {
        given(timezoneRepository.findById(999L)).willReturn(Optional.empty());

        assertThatThrownBy(() -> timezoneServiceImpl.getTimezoneById(999L))
                .isInstanceOf(NotFoundException.class)
                .hasMessageContaining("잘못된 입력입니다.");
    }
}
