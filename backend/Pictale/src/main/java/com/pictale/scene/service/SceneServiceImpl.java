package com.pictale.scene.service;

import com.pictale.scene.domain.Scene;
import com.pictale.scene.dto.SceneCreateRequestDto;
import com.pictale.scene.dto.SceneDeleteRequestDto;
import com.pictale.scene.repository.SceneRepository;

import com.pictale.place.domain.Place;
import com.pictale.place.repository.PlaceRepository;

import com.pictale.timezone.domain.Timezone;
import com.pictale.timezone.repository.TimezoneRepository;

import com.pictale.scenario.domain.Scenario;
import com.pictale.scenario.repository.ScenarioRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Transactional
public class SceneServiceImpl implements SceneService {

    private final SceneRepository sceneRepository;
    private final PlaceRepository placeRepository;
    private final TimezoneRepository timezoneRepository;
    private final ScenarioRepository scenarioRepository;

    @Override
    @Transactional
    public void createScene(SceneCreateRequestDto requestDto) {
        Scenario scenario = scenarioRepository.findById(requestDto.getScenarioId())
                .orElseThrow(() -> new IllegalArgumentException("해당 시나리오가 존재하지 않습니다."));

        Place place = placeRepository.findById(requestDto.getPlaceId())
                .orElseThrow(() -> new IllegalArgumentException("해당 장소가 존재하지 않습니다."));

        Timezone timezone = timezoneRepository.findById(requestDto.getTimezoneId())
                .orElseThrow(() -> new IllegalArgumentException("해당 시간대가 존재하지 않습니다."));

        Scene scene = new Scene(
                requestDto.getSceneSeq(),
                timezone,
                place,
                scenario
        );

        sceneRepository.save(scene);
    }

    @Override
    @Transactional
    public void deleteScene(SceneDeleteRequestDto requestDto) {
        Scene scene = sceneRepository.findById(requestDto.getSceneId())
                .orElseThrow(() -> new IllegalArgumentException("해당 장면이 존재하지 않습니다."));

        sceneRepository.delete(scene);
    }

}
