package com.pictale.scenario;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.pictale.scenario.controller.ScenarioController;
import com.pictale.scenario.dto.request.ScenarioCreateRequestDto;
import com.pictale.scenario.dto.request.ScenarioDeleteRequestDto;
import com.pictale.scenario.dto.request.ScenarioUpdateRequestDto;
import com.pictale.scenario.service.ScenarioServiceImpl;
import com.pictale.scenario.dto.response.ScenarioResponseDto;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.ArrayList;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ScenarioController.class)
@WithMockUser
class ScenarioControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ScenarioServiceImpl scenarioServiceImpl;

    @Test
    @DisplayName("시나리오 단건 조회 성공")
    void getScenarioById_success() throws Exception {
        // given
        Long scenarioId = 1L;

        ScenarioResponseDto responseDto = new ScenarioResponseDto(
                scenarioId,
                "동물 친구들 이야기",
                "자연",
                new ArrayList<>()
        );

        Mockito.when(scenarioServiceImpl.getScenarioById(scenarioId))
                .thenReturn(responseDto);

        // when & then
        mockMvc.perform(get("/scenarios/{scenarioId}", scenarioId)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.scenario.scenarioId").value(scenarioId))
                .andExpect(jsonPath("$.scenario.scenarioName").value("동물 친구들 이야기"))
                .andExpect(jsonPath("$.scenario.subjectName").value("자연"));
    }

    @Test
    @DisplayName("시나리오 생성 성공")
    void createScenario_success() throws Exception {
        // given
        ScenarioCreateRequestDto requestDto = new ScenarioCreateRequestDto();
        requestDto.setSubjectId(2L);

        Mockito.when(scenarioServiceImpl.createScenario(Mockito.any(ScenarioCreateRequestDto.class)))
                .thenReturn(100L);

        // when & then
        mockMvc.perform(post("/scenarios")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(new ObjectMapper().writeValueAsString(requestDto)))
                .andExpect(status().isCreated());
    }

    @Test
    @DisplayName("시나리오 수정 성공")
    void updateScenario_success() throws Exception {
        // given
        ScenarioUpdateRequestDto requestDto = new ScenarioUpdateRequestDto();
        requestDto.setScenarioId(1L);
        requestDto.setScenarioTitle("수정된 제목");
        requestDto.setSubjectId(3L);

        // when & then
        mockMvc.perform(put("/scenarios")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(new ObjectMapper().writeValueAsString(requestDto)))
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("시나리오 삭제 성공")
    void deleteScenario_success() throws Exception {
        // given
        ScenarioDeleteRequestDto requestDto = new ScenarioDeleteRequestDto();
        requestDto.setScenarioId(1L);

        // when & then
        mockMvc.perform(delete("/scenarios")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(new ObjectMapper().writeValueAsString(requestDto)))
                .andExpect(status().isOk());
    }
}
