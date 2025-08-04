package com.pictale.scene;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.pictale.scene.controller.SceneController;
import com.pictale.scene.dto.SceneCreateRequestDto;
import com.pictale.scene.dto.SceneDeleteRequestDto;
import com.pictale.scene.service.SceneServiceImpl;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.Mockito.doNothing;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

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
                .sceneSeq(1)
                .build();

        doNothing().when(sceneService).createScene(Mockito.any(SceneCreateRequestDto.class));

        mockMvc.perform(post("/scenes")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated());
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
