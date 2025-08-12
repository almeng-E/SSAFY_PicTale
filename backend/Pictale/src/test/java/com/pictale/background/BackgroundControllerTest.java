package com.pictale.background;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.pictale.background.controller.BackgroundController;
import com.pictale.background.dto.response.BackgroundResponseDto;
import com.pictale.background.service.BackgroundService;
import com.pictale.place.dto.response.PlaceResponseDto;
import com.pictale.subject.dto.response.SubjectResponseDto;
import com.pictale.timezone.dto.response.TimezoneResponseDto;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.anyLong;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(BackgroundController.class)
@WithMockUser
class BackgroundControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private BackgroundService backgroundService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    @DisplayName("GET /background - 배경 이미지 조회 성공")
    void getBackgroundImage_success() throws Exception {
        SubjectResponseDto subject = new SubjectResponseDto(1L, "등장인물");
        // given
        PlaceResponseDto place = new PlaceResponseDto(1L, subject,"under-sea", "바닷속");
        TimezoneResponseDto time = new TimezoneResponseDto(2L, "night", "밤");
        BackgroundResponseDto responseDto = BackgroundResponseDto.of(place, time);

        Mockito.when(backgroundService.getBackgroundImage(anyLong(), anyLong()))
                .thenReturn(responseDto);

        // when & then
        mockMvc.perform(get("/backgrounds")
                        .param("placeId", "1")
                        .param("timeId", "2")
                        .accept(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.place.placeName").value("under-sea"))
                .andExpect(jsonPath("$.timezone.timezoneName").value("night"))
                .andExpect(jsonPath("$.img").value("/images/backgrounds/under-sea/under-sea_night.png"));
    }
}
