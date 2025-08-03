package com.pictale.scene;

import com.pictale.scene.domain.Scene;
import com.pictale.scene.dto.SceneCreateRequestDto;
import com.pictale.scene.dto.SceneDeleteRequestDto;
import com.pictale.scene.repository.SceneRepository;
import com.pictale.scene.service.SceneServiceImpl;

import com.pictale.place.domain.Place;
import com.pictale.place.repository.PlaceRepository;
import com.pictale.scenario.domain.Scenario;
import com.pictale.scenario.repository.ScenarioRepository;
import com.pictale.scene.service.SceneService;
import com.pictale.timezone.domain.Timezone;
import com.pictale.timezone.repository.TimezoneRepository;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.Optional;

import static org.mockito.Mockito.*;

public class SceneServiceTest {

    private SceneRepository sceneRepository;
    private PlaceRepository placeRepository;
    private TimezoneRepository timezoneRepository;
    private ScenarioRepository scenarioRepository;
    private SceneService sceneService;

    @BeforeEach
    void setUp() {
        sceneRepository = mock(SceneRepository.class);
        placeRepository = mock(PlaceRepository.class);
        timezoneRepository = mock(TimezoneRepository.class);
        scenarioRepository = mock(ScenarioRepository.class);

        sceneService = new SceneServiceImpl(sceneRepository, placeRepository, timezoneRepository, scenarioRepository);
    }

    @Test
    void testCreateScene() {
        // given
        SceneCreateRequestDto requestDto = new SceneCreateRequestDto(1L, 2L, 3L, 1);

        Scenario mockScenario = mock(Scenario.class);
        Place mockPlace = mock(Place.class);
        Timezone mockTimezone = mock(Timezone.class);

        when(scenarioRepository.findById(1L)).thenReturn(Optional.of(mockScenario));
        when(placeRepository.findById(2L)).thenReturn(Optional.of(mockPlace));
        when(timezoneRepository.findById(3L)).thenReturn(Optional.of(mockTimezone));

        // when
        sceneService.createScene(requestDto);

        // then
        verify(sceneRepository, times(1)).save(any(Scene.class));
    }

    @Test
    void testDeleteScene() {
        // given
        Scene scene = mock(Scene.class);
        when(sceneRepository.findById(1L)).thenReturn(Optional.of(scene));

        SceneDeleteRequestDto requestDto = new SceneDeleteRequestDto(1L);

        // when
        sceneService.deleteScene(requestDto);

        // then
        verify(sceneRepository, times(1)).delete(scene);
    }
}
