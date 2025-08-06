package com.pictale.scenario;

import com.pictale.scenario.domain.Scenario;
import com.pictale.scenario.dto.request.ScenarioCreateRequestDto;
import com.pictale.scenario.dto.request.ScenarioDeleteRequestDto;
import com.pictale.scenario.dto.request.ScenarioUpdateRequestDto;
import com.pictale.subject.domain.Subject;
import com.pictale.scenario.dto.response.ScenarioResponseDto;
import com.pictale.scenario.repository.ScenarioRepository;
import com.pictale.scenario.service.ScenarioServiceImpl;
import com.pictale.subject.repository.SubjectRepository;
import com.pictale.user.domain.User;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ScenarioServiceTest {

    @Mock
    private ScenarioRepository scenarioRepository;

    @Mock
    private SubjectRepository subjectRepository;

    @InjectMocks
    private ScenarioServiceImpl scenarioService;

    @DisplayName("시나리오 생성")
    @Test
    void createScenario_success() {
        // given
        ScenarioCreateRequestDto requestDto = new ScenarioCreateRequestDto();
        requestDto.setSubjectId(1L);

        Subject mockSubject = mock(Subject.class);
        User mockUser = mock(User.class);

        Scenario mockScenario = new Scenario("새 시나리오", mockSubject, mockUser);
        ReflectionTestUtils.setField(mockScenario, "scenarioId", 10L);

        when(subjectRepository.findById(1L)).thenReturn(Optional.of(mockSubject));
        SecurityContextHolder.getContext().setAuthentication(
                new UsernamePasswordAuthenticationToken(mockUser, null)
        );
        when(scenarioRepository.save(any(Scenario.class))).thenReturn(mockScenario);

        // when
        Long result = scenarioService.createScenario(requestDto);

        // then
        assertEquals(10L, result);
    }

    @DisplayName("시나리오 단건 조회")
    @Test
    void getScenarioById_success() {
        // given
        Subject mockSubject = mock(Subject.class);
        when(mockSubject.getSubjectName()).thenReturn("자연");

        User mockUser = mock(User.class);
        Scenario scenario = new Scenario("동물 친구들의 모험", mockSubject, mockUser);
        ReflectionTestUtils.setField(scenario, "scenarioId", 1L);

        when(scenarioRepository.findById(1L)).thenReturn(Optional.of(scenario));

        // when
        ScenarioResponseDto result = scenarioService.getScenarioById(1L);

        // then
        assertEquals(1L, result.getScenarioId());
        assertEquals("동물 친구들의 모험", result.getScenarioName());
        assertEquals("자연", result.getSubjectName());
        assertTrue(result.getScenes().isEmpty());
    }

    @DisplayName("시나리오 수정")
    @Test
    void updateScenario_success() {
        // given
        ScenarioUpdateRequestDto requestDto = new ScenarioUpdateRequestDto();
        requestDto.setScenarioId(1L);
        requestDto.setScenarioTitle("수정된 제목");
        requestDto.setSubjectId(2L);

        Subject oldSubject = mock(Subject.class);
        Subject newSubject = mock(Subject.class);

        User mockUser = mock(User.class);
        Scenario scenario = new Scenario("원래 제목", oldSubject, mockUser);
        ReflectionTestUtils.setField(scenario, "scenarioId", 1L);

        when(scenarioRepository.findById(1L)).thenReturn(Optional.of(scenario));
        when(subjectRepository.findById(2L)).thenReturn(Optional.of(newSubject));

        // when
        scenarioService.updateScenario(requestDto);

        // then
        assertEquals("수정된 제목", scenario.getScenarioName());
        assertEquals(newSubject, scenario.getSubject());
    }

    @DisplayName("시나리오 삭제")
    @Test
    void deleteScenario_success() {
        // given
        ScenarioDeleteRequestDto requestDto = new ScenarioDeleteRequestDto();
        requestDto.setScenarioId(1L);

        Subject mockSubject = mock(Subject.class);
        User mockUser = mock(User.class);
        Scenario scenario = new Scenario("삭제용 시나리오", mockSubject, mockUser);
        ReflectionTestUtils.setField(scenario, "scenarioId", 1L);

        when(scenarioRepository.findById(1L)).thenReturn(Optional.of(scenario));

        // when
        scenarioService.deleteScenario(requestDto);

        // then
        verify(scenarioRepository).delete(scenario);
    }
}
