package com.pictale.subject;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.pictale.subject.controller.SubjectController;
import com.pictale.subject.dto.SubjectResponseDto;
import com.pictale.subject.service.SubjectService;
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

import static org.springframework.http.MediaType.APPLICATION_JSON;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(SubjectController.class)
@Import(SubjectControllerTest.MockConfig.class)
@WithMockUser
class SubjectControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private SubjectService subjectService;

    @TestConfiguration
    static class MockConfig {
        @Bean
        public SubjectService subjectService() {
            return Mockito.mock(SubjectService.class);
        }
    }

    @Test
    void getSubjects() throws Exception {
        // given
        List<SubjectResponseDto> mockResponse = List.of(
                new SubjectResponseDto(1L, "일상"),
                new SubjectResponseDto(2L, "자연")
        );
        Mockito.when(subjectService.getAllSubjects()).thenReturn(mockResponse);

        // when & then
        mockMvc.perform(get("/subject").accept(APPLICATION_JSON))
                .andExpect(status().isOk());
    }
}
