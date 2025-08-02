package com.pictale.scenario;

import com.pictale.scenario.domain.Scenario;
import com.pictale.subject.domain.Subject;
import com.pictale.scenario.dto.ScenarioResponseDto;
import com.pictale.scenario.repository.ScenarioRepository;
import com.pictale.scenario.service.ScenarioServiceImpl;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ScenarioServiceTest {

    @Mock
    private ScenarioRepository scenarioRepository;

    @InjectMocks
    private ScenarioServiceImpl scenarioService;

    @DisplayName("시나리오 단건 조회 : 시나리오 ID로 시나리오를 조회할 수 있다.")
    @Test
    void getScenarioById() {
        // given
        Subject mockSubject = mock(Subject.class);
        when(mockSubject.getSubjectName()).thenReturn("자연");

        Scenario scenario = Scenario.builder()
                .scenarioId(1L)
                .scenarioName("동물 친구들의 모험")
                .subject(mockSubject)
                .build();

        when(scenarioRepository.findById(1L)).thenReturn(Optional.of(scenario));

        // when
        ScenarioResponseDto result = scenarioService.getScenario(1L);

        // then
        assertEquals("동물 친구들의 모험", result.getScenarioName());
        assertEquals("자연", result.getSubjectName());
    }
}
