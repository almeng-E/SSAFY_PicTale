package com.pictale.wordgroup;

import com.pictale.wordgroup.controller.WordGroupController;
import com.pictale.wordgroup.dto.response.WordGroupResponseDto;
import com.pictale.wordgroup.service.WordGroupService;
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

import static org.mockito.Mockito.when;
import static org.springframework.http.MediaType.APPLICATION_JSON;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(WordGroupController.class)
@Import(WordGroupControllerTest.MockConfig.class)
@WithMockUser
class WordGroupControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private WordGroupService wordGroupService;

    @TestConfiguration
    static class MockConfig {
        @Bean
        public WordGroupService wordGroupService() {
            return Mockito.mock(WordGroupService.class);
        }
    }

    @Test
    @DisplayName("GET /words/groups - 전체 단어 그룹 조회 성공")
    void getAllWordGroups() throws Exception {
        // given
        List<WordGroupResponseDto> mockResponse = List.of(
                new WordGroupResponseDto(1L, "등장인물"),
                new WordGroupResponseDto(2L, "감정"),
                new WordGroupResponseDto(3L, "사물"),
                new WordGroupResponseDto(4L, "행동")
        );
        when(wordGroupService.getAllWordGroup()).thenReturn(mockResponse);

        // when & then
        mockMvc.perform(get("/words/groups").accept(APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(4))
                .andExpect(jsonPath("$[0].wordGroupId").value(1))
                .andExpect(jsonPath("$[0].wordGroup").value("등장인물"))
                .andExpect(jsonPath("$[3].wordGroup").value("행동"));
    }

    @Test
    @DisplayName("GET /words/groups/{id} - 단일 단어 그룹 조회 성공")
    void getWordGroupById_success() throws Exception {
        // given
        WordGroupResponseDto dto = new WordGroupResponseDto(2L, "감정");
        when(wordGroupService.getWordGroupById(2L)).thenReturn(dto);

        // when & then
        mockMvc.perform(get("/words/groups/2").accept(APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.wordGroupId").value(2))
                .andExpect(jsonPath("$.wordGroup").value("감정"));
    }

}
