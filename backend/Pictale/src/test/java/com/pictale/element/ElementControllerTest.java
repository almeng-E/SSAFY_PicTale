package com.pictale.element;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.pictale.element.controller.ElementController;
import com.pictale.element.dto.request.ElementCreateRequestDto;
import com.pictale.element.dto.request.ElementDeleteRequestDto;
import com.pictale.element.dto.request.ElementUpdateRequestDto;
import com.pictale.element.dto.response.ElementListResponseDto;
import com.pictale.element.dto.response.ElementResponseDto;
import com.pictale.element.exception.ElementNotFoundException;
import com.pictale.element.service.ElementService;
import com.pictale.word.domain.Word;
import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.wordgroup.domain.WordGroup;
import com.pictale.wordgroup.dto.WordGroupResponseDto;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ElementController.class)
@Import(ElementControllerTest.MockConfig.class)
@AutoConfigureMockMvc(addFilters = false)
class ElementControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @TestConfiguration
    static class MockConfig {
        @Bean
        public ElementService elementService() {
            return mock(ElementService.class);
        }
    }

    @Autowired
    private ElementService elementService;

    @Autowired
    private ObjectMapper objectMapper;

    @BeforeEach
    void resetMocks() {
        Mockito.reset(elementService);
    }

    @Nested
    @DisplayName("문장요소 생성")
    class CreateElement {

        @Test
        void createElement_success() throws Exception {
            ElementCreateRequestDto dto = new ElementCreateRequestDto();
            ReflectionTestUtils.setField(dto, "sentenceId", 1L);
            ReflectionTestUtils.setField(dto, "wordId", 2L);

            given(elementService.createElement(any())).willReturn(100L);

            mockMvc.perform(post("/elements")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(dto)))
                    .andExpect(status().isCreated())
                    .andExpect(content().string("100"));
        }

        @Test
        void createElement_fail_invalidInput() throws Exception {
            // sentenceId 생략 → @Valid 실패
            ElementCreateRequestDto dto = new ElementCreateRequestDto();
            ReflectionTestUtils.setField(dto, "wordId", 2L);

            mockMvc.perform(post("/elements")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(dto)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Nested
    @DisplayName("문장요소 조회")
    class GetElements {

        @Test
        void getElements_success() throws Exception {
            WordGroupResponseDto wordGroup = new WordGroupResponseDto(1L, "동사");

            Word word1 = mock(Word.class);
            given(word1.getWordId()).willReturn(1L);
            given(word1.getWord()).willReturn("먹다");
            given(word1.getWordGroup()).willReturn(mock(WordGroup.class));

            Word word2 = mock(Word.class);
            given(word2.getWordId()).willReturn(2L);
            given(word2.getWord()).willReturn("사과");
            given(word2.getWordGroup()).willReturn(mock(WordGroup.class));

            WordDetailResponseDto wordDto1 = WordDetailResponseDto.of(word1, null);
            WordDetailResponseDto wordDto2 = WordDetailResponseDto.of(word2, null);

            List<ElementResponseDto> list = List.of(
                    new ElementResponseDto(wordDto1, 1L),
                    new ElementResponseDto(wordDto2, 2L)
            );

            given(elementService.getElementsBySentenceId(1L))
                    .willReturn(new ElementListResponseDto(list));

            mockMvc.perform(get("/elements/1"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.elements[0].word.word").value("먹다"))
                    .andExpect(jsonPath("$.elements[1].wordSeq").value(2));
        }
    }

    @Nested
    @DisplayName("문장요소 순서 수정")
    class UpdateElement {

        @Test
        void updateElementSeq_success() throws Exception {
            ElementUpdateRequestDto dto = new ElementUpdateRequestDto();
            ReflectionTestUtils.setField(dto, "elementId", 10L);
            ReflectionTestUtils.setField(dto, "wordSeq", 3L);

            doNothing().when(elementService).updateElementSeq(any());

            mockMvc.perform(put("/elements")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(dto)))
                    .andExpect(status().isOk());
        }

        @Test
        void updateElementSeq_fail_notFound() throws Exception {
            doThrow(new ElementNotFoundException())
                    .when(elementService).updateElementSeq(any());

            ElementUpdateRequestDto dto = new ElementUpdateRequestDto();
            ReflectionTestUtils.setField(dto, "elementId", 999L);
            ReflectionTestUtils.setField(dto, "wordSeq", 1L);

            mockMvc.perform(put("/elements")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(dto)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Nested
    @DisplayName("문장요소 삭제")
    class DeleteElement {

        @Test
        void deleteElement_success() throws Exception {
            ElementDeleteRequestDto dto = new ElementDeleteRequestDto();
            dto.setElementId(20L);

            doNothing().when(elementService).deleteElement(dto);

            mockMvc.perform(delete("/elements")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(dto)))
                    .andExpect(status().isOk());
        }

        @Test
        void deleteElement_fail_notFound() throws Exception {
            doThrow(new ElementNotFoundException())
                    .when(elementService).deleteElement(any());

            ElementDeleteRequestDto dto = new ElementDeleteRequestDto();
            dto.setElementId(404L);

            mockMvc.perform(delete("/elements")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(dto)))
                    .andExpect(status().isBadRequest());
        }
    }
}
