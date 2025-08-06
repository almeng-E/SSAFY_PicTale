package com.pictale.scene;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.pictale.element.dto.response.ElementResponseDto;
import com.pictale.scene.controller.SceneController;
import com.pictale.scene.dto.request.SceneCreateRequestDto;
import com.pictale.scene.dto.request.SceneDeleteRequestDto;
import com.pictale.scene.dto.request.SceneUpdateRequestDto;
import com.pictale.scene.dto.response.SceneResponseDto;
import com.pictale.scene.service.SceneServiceImpl;

import com.pictale.sentence.dto.response.SentenceResponseDto;
import com.pictale.word.domain.Word;
import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.wordgroup.domain.WordGroup;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;

@WebMvcTest(SceneController.class)
@WithMockUser
public class SceneControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private SceneServiceImpl sceneService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    @DisplayName("장면 생성 테스트")
    void createScene_success() throws Exception {
        SceneCreateRequestDto request = SceneCreateRequestDto.builder()
                .scenarioId(1L)
                .placeId(2L)
                .timezoneId(3L)
                .sceneSeq(1L)
                .build();

        doNothing().when(sceneService).createScene(Mockito.any(SceneCreateRequestDto.class));

        mockMvc.perform(post("/scenes")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated());
    }

    @Test
    @DisplayName("장면 단건 조회 성공")
    void getScene_success() throws Exception {
        // given
        Long sceneId = 1L;

        Word word = mock(Word.class);
        WordGroup wordGroup = mock(WordGroup.class);

        when(word.getWordId()).thenReturn(1L);
        when(word.getWord()).thenReturn("먹다");
        when(word.getWordGroup()).thenReturn(wordGroup);

        when(wordGroup.getWordGroupId()).thenReturn(2L);
        when(wordGroup.getWordGroup()).thenReturn("행동");

        WordDetailResponseDto wordDto = WordDetailResponseDto.of(word, null);

        ElementResponseDto element = new ElementResponseDto(wordDto, 1L);
        SentenceResponseDto sentence = new SentenceResponseDto(1L, List.of(element));

        SceneResponseDto responseDto = new SceneResponseDto(
                1L, "아침", "공원", List.of(sentence)
        );

        given(sceneService.getScene(sceneId)).willReturn(responseDto);

        // when & then
        mockMvc.perform(get("/scenes/{sceneId}", sceneId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.sceneSeq").value(1L))
                .andExpect(jsonPath("$.timezoneNameKr").value("아침"))
                .andExpect(jsonPath("$.placeNameKr").value("공원"))
                .andExpect(jsonPath("$.sentences[0].sentenceSeq").value(1L))
                .andExpect(jsonPath("$.sentences[0].elements[0].word.word").value("먹다"));
    }

    @Test
    @DisplayName("장면 수정 성공")
    void updateScene_success() throws Exception {
        // given
        SceneUpdateRequestDto requestDto = new SceneUpdateRequestDto();
        requestDto.setSceneId(1L);
        requestDto.setSceneSeq(99L);
        requestDto.setPlaceId(2L);
        requestDto.setTimezoneId(3L);

        doNothing().when(sceneService).updateScene(requestDto);

        // when & then
        mockMvc.perform(put("/scenes")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(requestDto)))
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("장면 삭제 테스트")
    void deleteScene_success() throws Exception {
        SceneDeleteRequestDto request = SceneDeleteRequestDto.builder()
                .sceneId(1L)
                .build();

        doNothing().when(sceneService).deleteScene(Mockito.any(SceneDeleteRequestDto.class));

        mockMvc.perform(delete("/scenes")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());
    }
}
