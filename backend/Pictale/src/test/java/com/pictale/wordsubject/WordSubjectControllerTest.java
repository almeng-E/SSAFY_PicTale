package com.pictale.wordsubject;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.pictale.word.dto.response.WordResponseDto;
import com.pictale.wordgroup.dto.response.WordGroupResponseDto;
import com.pictale.wordsubject.controller.WordSubjectController;
import com.pictale.wordsubject.dto.WordSubjectResponseDto;
import com.pictale.wordsubject.service.WordSubjectService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WithMockUser
@WebMvcTest(WordSubjectController.class)
class WordSubjectControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private WordSubjectService wordSubjectService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    @DisplayName("subjectId로 단어 목록 조회 - WordResponseDto 포함")
    void getWordsBySubject_withWordResponseDto() throws Exception {
        // given
        Long subjectId = 7L;
        String subjectName = "모험";

        WordGroupResponseDto groupDto1 = new WordGroupResponseDto(1L, "자연");
        WordGroupResponseDto groupDto2 = new WordGroupResponseDto(2L, "상상");

        WordResponseDto word1 = new WordResponseDto(10L, "용", groupDto1);
        WordResponseDto word2 = new WordResponseDto(20L, "보물", groupDto2);

        WordSubjectResponseDto responseDto =
                new WordSubjectResponseDto(subjectId, subjectName, List.of(word1, word2));

        given(wordSubjectService.getWordsBySubjectId(subjectId)).willReturn(responseDto);

        // when & then
        mockMvc.perform(get("/word-subjects")
                        .param("subjectId", subjectId.toString())
                        .accept(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.subjectId").value(subjectId))
                .andExpect(jsonPath("$.subjectName").value(subjectName))

                .andExpect(jsonPath("$.words[0].wordId").value(10))
                .andExpect(jsonPath("$.words[0].word").value("용"))
                .andExpect(jsonPath("$.words[0].wordGroup.wordGroupId").value(1))
                .andExpect(jsonPath("$.words[0].wordGroup.wordGroup").value("자연"))

                .andExpect(jsonPath("$.words[1].wordId").value(20))
                .andExpect(jsonPath("$.words[1].word").value("보물"))
                .andExpect(jsonPath("$.words[1].wordGroup.wordGroupId").value(2))
                .andExpect(jsonPath("$.words[1].wordGroup.wordGroup").value("상상"));
    }
}
