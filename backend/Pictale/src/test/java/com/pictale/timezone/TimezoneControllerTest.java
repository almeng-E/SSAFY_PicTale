package com.pictale.timezone;

import com.pictale.timezone.controller.TimezoneController;
import com.pictale.timezone.dto.TimezoneResponseDto;
import com.pictale.timezone.service.TimezoneService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.BDDMockito.given;
import static org.springframework.http.MediaType.APPLICATION_JSON;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(TimezoneController.class)
@Import(TimezoneControllerTest.MockConfig.class)
@WithMockUser
class TimezoneControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private TimezoneService timezoneService;

    @TestConfiguration
    static class MockConfig {
        @Bean
        public TimezoneService timezoneService() {
            return Mockito.mock(TimezoneService.class);
        }
    }

    @Test
    @DisplayName("전체 타임존 조회")
    void getAllTimezones() throws Exception {
        given(timezoneService.getAllTimezones()).willReturn(List.of(
                new TimezoneResponseDto(1L, "noon", "점심"),
                new TimezoneResponseDto(2L, "evening", "저녁"),
                new TimezoneResponseDto(3L, "night", "밤")
        ));

        mockMvc.perform(get("/timezone").accept(APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(3))
                .andExpect(jsonPath("$[1].timezoneNameKr").value("저녁"));
    }

    @Test
    @DisplayName("ID로 단건 조회")
    void getTimezoneById() throws Exception {
        given(timezoneService.getTimezoneById(2L))
                .willReturn(new TimezoneResponseDto(2L, "evening", "저녁"));

        mockMvc.perform(get("/timezone/2").accept(APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.timezoneName").value("evening"));
    }
}
