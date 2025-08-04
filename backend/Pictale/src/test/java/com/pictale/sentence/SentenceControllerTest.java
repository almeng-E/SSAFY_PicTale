package com.pictale.sentence;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.pictale.sentence.controller.SentenceController;
import com.pictale.sentence.dto.request.SentenceCreateRequestDto;
import com.pictale.sentence.dto.request.SentenceDeleteRequestDto;
import com.pictale.sentence.dto.request.SentenceUpdateRequestDto;
import com.pictale.sentence.service.SentenceService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.BDDMockito.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.http.MediaType.APPLICATION_JSON;

@WebMvcTest(controllers = SentenceController.class)
@Import({SentenceControllerTest.MockConfig.class}) // 전역 예외 처리기가 있다면 여기에 추가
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
                .andExpect(status().isInternalServerError());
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
                .andExpect(status().isInternalServerError());
    }

    @Test
    @DisplayName("문장 순서 수정")
    void updateSentence() throws Exception {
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
                .andExpect(status().isInternalServerError());
    }
}
