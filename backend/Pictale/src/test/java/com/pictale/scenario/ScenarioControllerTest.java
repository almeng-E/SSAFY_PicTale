package com.pictale.scenario;

import com.pictale.scenario.controller.ScenarioController;
import com.pictale.scenario.service.ScenarioServiceImpl;
import com.pictale.scenario.dto.ScenarioResponseDto;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ScenarioController.class)
@WithMockUser
public class ScenarioControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ScenarioServiceImpl scenarioServiceImpl;

    @Test
    @DisplayName("시나리오 단건 조회 성공")
    void getScenarioById_success() throws Exception {
        // given
        Long scenarioId = 1L;
        ScenarioResponseDto responseDto = ScenarioResponseDto.builder()
                .scenarioId(scenarioId)
                .scenarioName("동물 친구들 이야기")
                .subjectName("자연")
                .build();

        Mockito.when(scenarioServiceImpl.getScenario(scenarioId))
                .thenReturn(responseDto);

        // when & then
        mockMvc.perform(get("/scenarios/{scenarioId}", scenarioId)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.scenarioId").value(scenarioId))
                .andExpect(jsonPath("$.scenarioName").value("동물 친구들 이야기"));
    }
}
