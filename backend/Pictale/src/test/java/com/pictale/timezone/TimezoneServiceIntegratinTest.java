package com.pictale.timezone;

import com.pictale.timezone.dto.TimezoneResponseDto;
import com.pictale.timezone.service.TimezoneService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static org.assertj.core.api.Assertions.*;

@SpringBootTest
@Transactional(readOnly = true)
class TimezoneServiceIntegrationTest {

    @Autowired
    private TimezoneService timezoneService;

    @Test
    @DisplayName("실제 DB에서 전체 타임존을 조회한다.")
    void getAllTimezones_fromDb() {
        List<TimezoneResponseDto> result = timezoneService.getAllTimezones();

        assertThat(result).hasSize(3);
        assertThat(result)
                .extracting("timezoneId", "timezoneNameKr")
                .containsExactlyInAnyOrder(
                        tuple(1L, "점심"),
                        tuple(2L, "저녁"),
                        tuple(3L, "밤")
                );
    }

    @Test
    @DisplayName("실제 DB에서 단건 타임존을 조회한다.")
    void getTimezoneById_fromDb() {
        TimezoneResponseDto result = timezoneService.getTimezoneById(2L);

        assertThat(result.getTimezoneName()).isEqualTo("evening");
        assertThat(result.getTimezoneNameKr()).isEqualTo("저녁");
    }
}
