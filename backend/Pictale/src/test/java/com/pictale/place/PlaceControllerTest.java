package com.pictale.place;

import com.pictale.place.controller.PlaceController;
import com.pictale.place.dto.response.PlaceResponseDto;
import com.pictale.place.service.PlaceServiceImpl;
import com.pictale.subject.dto.response.SubjectResponseDto;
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

import static org.springframework.http.MediaType.APPLICATION_JSON;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(PlaceController.class)
@Import(PlaceControllerTest.MockConfig.class)
@WithMockUser
public class PlaceControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private PlaceServiceImpl placeServiceImpl;

    @TestConfiguration
    static class MockConfig {
        @Bean
        public PlaceServiceImpl placeServiceImpl() {
            return Mockito.mock(PlaceServiceImpl.class);
        }
    }

    @Test
    void getAllPlaces() throws Exception {
        // given
        SubjectResponseDto subject = new SubjectResponseDto(1L, "일상");
        List<PlaceResponseDto> places = List.of(
                new PlaceResponseDto(1L, subject, "house", "집"),
                new PlaceResponseDto(2L, subject, "kindergarden", "유치원")
        );
        Mockito.when(placeServiceImpl.getAllPlaces()).thenReturn(places);

        // when & then
        mockMvc.perform(get("/places").accept(APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].placeName").value("house"))
                .andExpect(jsonPath("$[0].placeNameKr").value("집"))
                .andExpect(jsonPath("$[0].subject.subjectName").value("일상"));
    }

    @Test
    void getPlacesBySubjectId() throws Exception {
        // given
        SubjectResponseDto subject = new SubjectResponseDto(2L, "자연");
        List<PlaceResponseDto> places = List.of(
                new PlaceResponseDto(3L, subject, "forest", "산/숲"),
                new PlaceResponseDto(4L, subject, "sea", "바다")
        );
        Mockito.when(placeServiceImpl.getPlacesBySubjectId(2L)).thenReturn(places);

        // when & then
        mockMvc.perform(get("/places").param("subjectId", "2").accept(APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].placeNameKr").value("산/숲"))
                .andExpect(jsonPath("$[1].placeNameKr").value("바다"))
                .andExpect(jsonPath("$[0].subject.subjectId").value(2));
    }

    @Test
    void getPlaceById() throws Exception {
        // given
        SubjectResponseDto subject = new SubjectResponseDto(3L, "모험");
        PlaceResponseDto place = new PlaceResponseDto(10L, subject, "pirate-ship", "해적선");
        Mockito.when(placeServiceImpl.getPlaceById(10L)).thenReturn(place);

        // when & then
        mockMvc.perform(get("/places/10").accept(APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.placeId").value(10))
                .andExpect(jsonPath("$.placeName").value("pirate-ship"))
                .andExpect(jsonPath("$.placeNameKr").value("해적선"))
                .andExpect(jsonPath("$.subject.subjectName").value("모험"));
    }
}
