package com.pictale.word;

import com.pictale.word.controller.WordController;
import com.pictale.word.dto.response.WordResponseDto;
import com.pictale.word.service.WordService;
import com.pictale.wordgroup.domain.WordGroup;
import com.pictale.wordgroup.dto.WordGroupResponseDto;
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

@WebMvcTest(WordController.class)
@Import(WordControllerTest.MockConfig.class)
@WithMockUser
public class WordControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private WordService wordService;

    @TestConfiguration
    static class MockConfig {
        @Bean
        public WordService wordService() {
            return Mockito.mock(WordService.class);
        }
    }

    @Test
    @DisplayName("전체 단어 목록 조회에 성공한다")
    void shouldReturnAllWords() throws Exception {
        WordGroupResponseDto group = WordGroupResponseDto.of(new WordGroup(1L, "등장인물"));

        given(wordService.getAllWords()).willReturn(List.of(
                new WordResponseDto(1L, "임금님", group),
                new WordResponseDto(2L, "강아지", group)
        ));

        mockMvc.perform(get("/words").accept(APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].word").value("임금님"));
    }

    @Test
    @DisplayName("단어 ID로 조회된다")
    void shouldReturnWordById() throws Exception {
        WordGroupResponseDto group = WordGroupResponseDto.of(new WordGroup(1L, "등장인물"));

        given(wordService.getWordById(1L))
                .willReturn(new WordResponseDto(1L, "임금님", group));

        mockMvc.perform(get("/words/1").accept(APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.word").value("임금님"))
                .andExpect(jsonPath("$.wordGroup.wordGroup").value("등장인물"));
    }

    @Test
    @DisplayName("그룹 ID로 단어 목록 조회에 성공한다")
    void shouldReturnWordsByGroupId() throws Exception {
        WordGroupResponseDto group = WordGroupResponseDto.of(new WordGroup(1L, "등장인물"));

        given(wordService.getWordsByGroupId(1L)).willReturn(List.of(
                new WordResponseDto(1L, "임금님", group),
                new WordResponseDto(2L, "왕자", group)
        ));

        mockMvc.perform(get("/words?wordGroupId=1").accept(APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[1].word").value("왕자"));
    }
}
