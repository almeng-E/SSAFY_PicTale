package com.pictale.sentence;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.pictale.element.dto.response.ElementResponseDto;
import com.pictale.sentence.controller.SentenceController;
import com.pictale.sentence.dto.request.SentenceCreateRequestDto;
import com.pictale.sentence.dto.request.SentenceDeleteRequestDto;
import com.pictale.sentence.dto.request.SentenceUpdateRequestDto;
import com.pictale.sentence.dto.response.SentenceListResponseDto;
import com.pictale.sentence.dto.response.SentenceResponseDto;
import com.pictale.sentence.service.SentenceService;
import com.pictale.word.domain.Word;
import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.wordgroup.domain.WordGroup;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.BDDMockito.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.http.MediaType.APPLICATION_JSON;

@WebMvcTest(controllers = SentenceController.class)
@Import({SentenceControllerTest.MockConfig.class})
@WithMockUser
class SentenceControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private SentenceService sentenceService;

    @TestConfiguration
    static class MockConfig {
        @Bean
        public SentenceService sentenceService() {
            return Mockito.mock(SentenceService.class);
        }
    }

    @Test
    @DisplayName("문장 생성")
    void createSentence() throws Exception {
        SentenceCreateRequestDto request = new SentenceCreateRequestDto(1L);
        given(sentenceService.createSentence(any())).willReturn(100L);

        mockMvc.perform(post("/sentences")
                        .contentType(APPLICATION_JSON)
                        .with(csrf())
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(content().string("100"));
    }

    @Test
    @DisplayName("문장 생성 실패 - 존재하지 않는 sceneId")
    void createSentence_fail_sceneNotFound() throws Exception {
        SentenceCreateRequestDto request = new SentenceCreateRequestDto(999L);
        given(sentenceService.createSentence(any()))
                .willThrow(new IllegalArgumentException("존재하지 않는 sceneId입니다."));

        mockMvc.perform(post("/sentences")
                        .contentType(APPLICATION_JSON)
                        .with(csrf())
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("문장 조회 성공 - 특정 sceneId에 대한 문장 리스트 조회")
    void getSentencesBySceneId_success() throws Exception {
        // given
        Long sceneId = 5L;

        WordGroup group = new WordGroup();
        ReflectionTestUtils.setField(group, "wordGroup", "행동");

        Word word1 = new Word();
        ReflectionTestUtils.setField(word1, "wordId", 1L);
        ReflectionTestUtils.setField(word1, "word", "먹다");
        ReflectionTestUtils.setField(word1, "wordGroup", group);

        Word word2 = new Word();
        ReflectionTestUtils.setField(word2, "wordId", 2L);
        ReflectionTestUtils.setField(word2, "word", "웃다");
        ReflectionTestUtils.setField(word2, "wordGroup", group);

        WordDetailResponseDto wordDto1 = WordDetailResponseDto.of(word1, null);
        WordDetailResponseDto wordDto2 = WordDetailResponseDto.of(word2, null);

        ElementResponseDto element1 = new ElementResponseDto(wordDto1, 1L);
        ElementResponseDto element2 = new ElementResponseDto(wordDto2, 2L);

        SentenceResponseDto sentence1 = new SentenceResponseDto(10L, 1L, List.of(element1, element2));
        SentenceResponseDto sentence2 = new SentenceResponseDto(11L, 2L, List.of(element1));

        SentenceListResponseDto responseDto = new SentenceListResponseDto(List.of(sentence1, sentence2));

        given(sentenceService.getSentencesBySceneId(sceneId)).willReturn(responseDto);

        // when & then
        mockMvc.perform(get("/sentences/{sceneId}", sceneId)
                        .accept(APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.sentences").isArray())
                .andExpect(jsonPath("$.sentences[0].sentenceId").value(10L))
                .andExpect(jsonPath("$.sentences[0].elements[0].word.word").value("먹다"))
                .andExpect(jsonPath("$.sentences[0].elements[1].word.word").value("웃다"));

        verify(sentenceService).getSentencesBySceneId(sceneId);
    }

    @Test
    @DisplayName("문장 순서 수정")
    void updateSentenceSeq_success() throws Exception {
        SentenceUpdateRequestDto request = new SentenceUpdateRequestDto(1L, 2L);
        willDoNothing().given(sentenceService).updateSentenceSeq(any());

        mockMvc.perform(put("/sentences")
                        .contentType(APPLICATION_JSON)
                        .with(csrf())
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("문장 수정 실패 - 존재하지 않는 sentenceId")
    void updateSentence_fail_notFound() throws Exception {
        SentenceUpdateRequestDto request = new SentenceUpdateRequestDto(999L, 2L);
        willThrow(new IllegalArgumentException("존재하지 않는 sentenceId입니다."))
                .given(sentenceService).updateSentenceSeq(any());

        mockMvc.perform(put("/sentences")
                        .contentType(APPLICATION_JSON)
                        .with(csrf())
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("문장 삭제")
    void deleteSentence() throws Exception {
        SentenceDeleteRequestDto request = new SentenceDeleteRequestDto(1L);
        willDoNothing().given(sentenceService).deleteSentence(any());

        mockMvc.perform(delete("/sentences")
                        .contentType(APPLICATION_JSON)
                        .with(csrf())
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("문장 삭제 실패 - 존재하지 않는 sentenceId")
    void deleteSentence_fail_notFound() throws Exception {
        SentenceDeleteRequestDto request = new SentenceDeleteRequestDto(999L);
        willThrow(new IllegalArgumentException("존재하지 않는 sentenceId입니다."))
                .given(sentenceService).deleteSentence(any());

        mockMvc.perform(delete("/sentences")
                        .contentType(APPLICATION_JSON)
                        .with(csrf())
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest());
    }
}
