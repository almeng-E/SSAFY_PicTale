package com.pictale.timezone;

import com.pictale.timezone.dto.response.TimezoneResponseDto;
import com.pictale.timezone.service.TimezoneServiceImpl;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static org.assertj.core.api.Assertions.*;

@SpringBootTest
@Transactional(readOnly = true)
class TimezoneServiceImplIntegrationTest {

    @Autowired
    private TimezoneServiceImpl timezoneServiceImpl;

    @Test
    @DisplayName("실제 DB에서 전체 시간대를 조회한다.")
    void getAllTimezones_fromDb() {
        List<TimezoneResponseDto> result = timezoneServiceImpl.getAllTimezones();

        assertThat(result).hasSize(2);
        assertThat(result)
                .extracting("timezoneId", "timezoneNameKr")
                .containsExactlyInAnyOrder(
                        tuple(1L, "낮"),
                        tuple(2L, "밤")
                );
    }

    @Test
    @DisplayName("실제 DB에서 단건 시간대를 조회한다.")
    void getTimezoneById_fromDb() {
        TimezoneResponseDto result = timezoneServiceImpl.getTimezoneById(2L);

        assertThat(result.getTimezoneName()).isEqualTo("night");
        assertThat(result.getTimezoneNameKr()).isEqualTo("밤");
    }
}
