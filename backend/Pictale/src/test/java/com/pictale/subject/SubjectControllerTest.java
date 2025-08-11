package com.pictale.subject;

import com.pictale.subject.controller.SubjectController;
import com.pictale.subject.dto.response.SubjectResponseDto;
import com.pictale.subject.service.SubjectServiceImpl;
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
    private SubjectServiceImpl subjectServiceImpl;

    @TestConfiguration
    static class MockConfig {
        @Bean
        public SubjectServiceImpl subjectService() {
            return Mockito.mock(SubjectServiceImpl.class);
        }
    }

    @Test
    void getSubjects() throws Exception {
        // given
        List<SubjectResponseDto> mockResponse = List.of(
                new SubjectResponseDto(1L, "일상"),
                new SubjectResponseDto(2L, "자연")
        );
        Mockito.when(subjectServiceImpl.getAllSubjects()).thenReturn(mockResponse);

        // when & then
        mockMvc.perform(get("/subjects").accept(APPLICATION_JSON))
                .andExpect(status().isOk());
    }
}
