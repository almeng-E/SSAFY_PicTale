package com.pictale.tale;

import com.pictale.tale.controller.TaleController;
import com.pictale.tale.dto.TaleListResponseDto;
import com.pictale.tale.service.TaleService;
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

import java.time.LocalDateTime;
import java.util.List;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(TaleController.class)
@Import(TaleControllerTest.MockConfig.class)
class TaleControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private TaleService taleService;

    @TestConfiguration
    static class MockConfig {
        @Bean
        public TaleService taleService() {
            return Mockito.mock(TaleService.class);
        }
    }

    @WithMockUser(username = "testuser", roles = {"USER"})
    @DisplayName("전체 그림책 리스트를 가져올 수 있다.")
    @Test
    void getTales() throws Exception {
        // given
        List<TaleListResponseDto> mockResult = List.of(
                new TaleListResponseDto("인어공주의 여행",
                        "cover.jpg",
                        true,
                        "인어공주의 신나는 바다 모험 이야기!",
                        LocalDateTime.now(),
                        "판타지",
                        "혜윤")
        );
        Mockito.when(taleService.getAllPublishedTales(Mockito.any())).thenReturn(mockResult);

        // when & then
        mockMvc.perform(get("/api/v1/tales"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.tales[0].taleTitle").value("인어공주의 여행"));
    }
}
