package com.pictale.timezone;

import com.pictale.timezone.controller.TimezoneController;
import com.pictale.timezone.dto.response.TimezoneResponseDto;
import com.pictale.timezone.service.TimezoneServiceImpl;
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
    private TimezoneServiceImpl timezoneServiceImpl;

    @TestConfiguration
    static class MockConfig {
        @Bean
        public TimezoneServiceImpl timezoneService() {
            return Mockito.mock(TimezoneServiceImpl.class);
        }
    }

    @Test
    @DisplayName("전체 시간대 조회")
    void getAllTimezones() throws Exception {
        given(timezoneServiceImpl.getAllTimezones()).willReturn(List.of(
                new TimezoneResponseDto(1L, "noon", "낮"),
                new TimezoneResponseDto(2L, "night", "밤")
        ));

        mockMvc.perform(get("/timezones").accept(APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[1].timezoneNameKr").value("밤"));
    }

    @Test
    @DisplayName("ID로 단건 조회")
    void getTimezoneById() throws Exception {
        given(timezoneServiceImpl.getTimezoneById(2L))
                .willReturn(new TimezoneResponseDto(2L, "night", "밤"));

        mockMvc.perform(get("/timezones/2").accept(APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.timezoneName").value("night"));
    }
}
